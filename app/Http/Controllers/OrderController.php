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
use App\Http\Requests\OpenOrderRequest;
use App\Http\Requests\AddOrderItemRequest;
use Illuminate\Validation\ValidationException;

class OrderController extends Controller
{
    public function index(Request $request)
    {
        $status = $request->query('status'); // open / closed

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
    public function open(OpenOrderRequest $request)
    {
        $tableId = (int) $request->validated()['table_id'];

        try {
            $order = DB::transaction(function () use ($tableId) {
                // lock row untuk hindari race
                $table = Table::whereKey($tableId)->lockForUpdate()->firstOrFail();

                if ($table->status === 'occupied') {
                    throw ValidationException::withMessages([
                        'table_id' => 'Meja sedang occupied.',
                    ]);
                }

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

            return redirect()->route('orders.show', $order)->with('success', 'Order dibuka.');
        } catch (ValidationException $e) {
            return back()->withErrors($e->errors());
        } catch (\Throwable $e) {
            report($e);
            return back()->with('error', 'Gagal membuka order. Coba lagi.');
        }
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
    public function addItem(AddOrderItemRequest $request, Order $order)
    {
        if ($order->status !== 'open') {
            return back()->with('error', 'Order sudah ditutup.');
        }

        $data = $request->validated();

        $food = Food::whereKey($data['food_id'])
            ->where('is_active', true)
            ->first();

        if (!$food) {
            return back()->withErrors(['food_id' => 'Menu tidak aktif / tidak ditemukan.']);
        }

        DB::transaction(function () use ($order, $food, $data) {
            $qty = (int) $data['qty'];

            $item = $order->items()->where('food_id', $food->id)->first();

            if ($item) {
                $newQty = $item->qty + $qty;

                $item->update([
                    'qty' => $newQty,
                    'subtotal' => $newQty * $item->price,
                ]);
            } else {
                $order->items()->create([
                    'food_id' => $food->id,
                    'qty' => $qty,
                    'price' => $food->price,
                    'subtotal' => $qty * $food->price,
                ]);
            }
        });

        return back()->with('success', 'Item ditambahkan.');
    }


    // close order
    public function close(Order $order)
    {
        if ($order->status === 'closed') {
            return redirect()->route('orders.show', $order)->with('success', 'Order sudah ditutup.');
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
