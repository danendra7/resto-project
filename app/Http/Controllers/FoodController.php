<?php

namespace App\Http\Controllers;

use App\Models\Food;
use Illuminate\Http\Request;
use Inertia\Inertia;

class FoodController extends Controller
{
    public function index()
    {
        return Inertia::render('Foods/Index', [
            'foods' => Food::query()
                ->orderBy('name')
                ->get(['id', 'name', 'price', 'is_active']),
        ]);
    }

    public function create()
    {
        return Inertia::render('Foods/Create');
    }

    public function store(Request $request)
    {
        $data = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'price' => ['required', 'integer', 'min:0'],
            'is_active' => ['required', 'boolean'],
        ]);

        Food::create($data);

        return redirect()->route('foods.index')->with('success', 'Makanan berhasil ditambahkan.');
    }

    public function edit(Food $food)
    {
        return Inertia::render('Foods/Edit', [
            'foods' => $food->only('id', 'name', 'price', 'is_active'),
        ]);
    }

    public function update(Request $request, Food $food)
    {
        $data = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'price' => ['required', 'integer', 'min:0'],
            'is_active' => ['required', 'boolean'],
        ]);

        $food->update($data);

        return redirect()->route('foods.index')->with('success', 'Makanan berhasil diupdate.');
    }

    public function destroy(Food $food)
    {
        $food->delete();

        return redirect()->route('foods.index')->with('success', 'Makanan berhasil dihapus.');
    }
}
