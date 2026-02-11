<?php

namespace App\Http\Controllers;

use App\Models\Table;
use Inertia\Inertia;

class TableController extends Controller
{
    public function index()
    {
        $tables = Table::query()
            ->with(['openOrder:id,table_id'])
            ->orderBy('number')
            ->get(['id', 'number', 'status'])
            ->map(fn($t) => [
                'id' => $t->id,
                'number' => $t->number,
                'status' => $t->status,
                'open_order_id' => $t->openOrder?->id,
            ]);

        return Inertia::render('Tables/Index', [
            'tables' => $tables,
        ]);
    }
}
