<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;
use App\Models\Table;
use App\Models\Order;
use App\Models\Food;

class DashboardController extends Controller
{
    public function index()
    {
        return inertia('Dashboard', [
            'total_tables' => Table::count(),
            'available_tables' => Table::where('status', 'available')->count(),
            'open_orders' => Order::where('status', 'open')->count(),
            'active_foods' => Food::where('is_active', true)->count(),
        ]);
    }
}
