<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class UserSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $pelayan = User::updateOrCreate(
            ['email' => 'pelayan@test.com'],
            [
                'name' => 'Pelayan',
                'password' => Hash::make('password'),
            ]
        );
        $pelayan->assignRole('pelayan');

        $kasir = User::updateOrCreate(
            ['email' => 'kasir@test.com'],
            [
                'name' => 'Kasir',
                'password' => Hash::make('password'),
            ]
        );
        $kasir->assignRole('kasir');
    }
}
