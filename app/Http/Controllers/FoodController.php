<?php

namespace App\Http\Controllers;

use App\Models\Food;
use Illuminate\Http\Request;
use Inertia\Inertia;
use App\Http\Requests\StoreFoodRequest;
use App\Http\Requests\UpdateFoodRequest;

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

    public function store(StoreFoodRequest $request)
    {
        Food::create($request->validated());
        return redirect()->route('foods.index')->with('success', 'Menu dibuat.');
    }

    public function edit(Food $food)
    {
        return Inertia::render('Foods/Edit', [
            'foods' => $food->only('id', 'name', 'price', 'is_active'),
        ]);
    }

    public function update(UpdateFoodRequest $request, Food $food)
    {
        $food->update($request->validated());
        return redirect()->route('foods.index')->with('success', 'Menu diupdate.');
    }

    public function destroy(Food $food)
    {
        $food->delete();

        return redirect()->route('foods.index')->with('success', 'Makanan berhasil dihapus.');
    }
}
