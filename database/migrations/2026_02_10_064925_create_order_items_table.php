<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('order_items', function (Blueprint $table) {
            $table->id();

            $table->foreignId('order_id')->constrained('orders')->cascadeOnDelete();
            $table->foreignId('food_id')->constrained('foods')->restrictOnDelete();

            $table->unsignedInteger('qty');
            $table->unsignedInteger('price');    // snapshot harga saat order
            $table->unsignedInteger('subtotal'); // qty * price

            $table->timestamps();

            $table->unique(['order_id', 'food_id']); // biar update qty kalau item sama
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('order_items');
    }
};
