<?php

namespace App\Http\Controllers;

use App\Models\Table;
use Inertia\Inertia;

class TableController extends Controller
{
    public function index()
    {
        return Inertia::render('Tables/Index', [
            'tables' => Table::query()
                ->orderBy('number')
                ->get(['id', 'number', 'status']),
        ]);
    }
}