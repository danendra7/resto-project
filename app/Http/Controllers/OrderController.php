<?php

namespace App\Http\Controllers;

use App\Models\Food;
use App\Models\Order;
use App\Models\OrderItem;
use App\Models\Table;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;

class OrderController extends Controller
{
    public function index(Request $request)
    {
        $status = $request->query('status'); // open / closed / null

        $q = \App\Models\Order::query()
            ->with(['table:id,number'])
            ->latest('id');

        if (in_array($status, ['open', 'closed'], true)) {
            $q->where('status', $status);
        }

        $orders = $q->paginate(10)->withQueryString();

        return Inertia::render('Orders/Index', [
            'filters' => ['status' => $status],
            'orders' => $orders->through(fn($o) => [
                'id' => $o->id,
                'status' => $o->status,
                'table_number' => $o->table->number,
                'opened_at' => $o->opened_at?->toISOString(),
                'closed_at' => $o->closed_at?->toISOString(),
            ]),
        ]);
    }

    // open order dari meja
    public function open(Request $request)
    {
        $data = $request->validate([
            'table_id' => ['required', 'exists:tables,id'],
        ]);

        $table = Table::findOrFail($data['table_id']);

        if ($table->status !== 'available') {
            return back()->with('error', 'Meja sedang digunakan.');
        }

        $order = DB::transaction(function () use ($table) {
            $order = Order::create([
                'table_id' => $table->id,
                'open_table_id' => $table->id,
                'opened_by' => Auth::id(),
                'status' => 'open',
                'opened_at' => now(),
            ]);

            $table->update(['status' => 'occupied']);

            return $order;
        });

        return redirect()->route('orders.show', $order)->with('success', 'Order berhasil dibuka.');
    }

    // halaman detail order
    public function show(Order $order)
    {
        $order->load(['table:id,number,status', 'items.food:id,name']);

        return Inertia::render('Orders/Show', [
            'order' => [
                'id' => $order->id,
                'status' => $order->status,
                'opened_at' => $order->opened_at?->toISOString(),
                'closed_at' => $order->closed_at?->toISOString(),
                'table' => $order->table,
                'items' => $order->items->map(fn($it) => [
                    'id' => $it->id,
                    'food_id' => $it->food_id,
                    'food_name' => $it->food->name,
                    'qty' => $it->qty,
                    'price' => $it->price,
                    'subtotal' => $it->subtotal,
                ]),
                'total' => (int) $order->items->sum('subtotal'),
            ],
            'foods' => Food::query()
                ->where('is_active', true)
                ->orderBy('name')
                ->get(['id', 'name', 'price']),
        ]);
    }

    // add item ke order (kalau food sudah ada, update qty)
    public function addItem(Request $request, Order $order)
    {
        if ($order->status !== 'open') {
            return back()->with('error', 'Order sudah ditutup.');
        }

        $data = $request->validate([
            'food_id' => ['required', 'exists:foods,id'],
            'qty' => ['required', 'integer', 'min:1'],
        ]);

        $food = Food::findOrFail($data['food_id']);

        DB::transaction(function () use ($order, $food, $data) {
            $item = OrderItem::where('order_id', $order->id)
                ->where('food_id', $food->id)
                ->first();

            if ($item) {
                $item->qty += (int) $data['qty'];
                $item->price = (int) $food->price;
                $item->subtotal = $item->qty * $item->price;
                $item->save();
            } else {
                OrderItem::create([
                    'order_id' => $order->id,
                    'food_id' => $food->id,
                    'qty' => (int) $data['qty'],
                    'price' => (int) $food->price,
                    'subtotal' => (int) $data['qty'] * (int) $food->price,
                ]);
            }
        });

        return back()->with('success', 'Item ditambahkan.');
    }

    // close order
    public function close(Order $order)
    {
        if ($order->status !== 'open') {
            return back()->with('error', 'Order sudah ditutup.');
        }

        DB::transaction(function () use ($order) {
            $order->update([
                'status' => 'closed',
                'closed_by' => Auth::id(),
                'closed_at' => now(),
                'open_table_id' => null,
            ]);

            $order->table()->update(['status' => 'available']);
        });

        return redirect()->route('tables.index')->with('success', 'Order ditutup.');
    }

    public function receipt(\App\Models\Order $order)
    {
        $order->load(['table:id,number', 'items.food:id,name']);

        $items = $order->items->map(fn($it) => [
            'food_name' => $it->food->name,
            'qty' => $it->qty,
            'price' => $it->price,
            'subtotal' => $it->subtotal,
        ]);

        return Inertia::render('Orders/Receipt', [
            'order' => [
                'id' => $order->id,
                'status' => $order->status,
                'table_number' => $order->table->number,
                'opened_at' => $order->opened_at?->toISOString(),
                'closed_at' => $order->closed_at?->toISOString(),
                'items' => $items,
                'total' => (int) $order->items->sum('subtotal'),
            ],
        ]);
    }
}
