<?php

namespace Database\Seeders;

use App\Models\Category;
use Illuminate\Database\Seeder;

class CategorySeeder extends Seeder
{
    public function run(): void
    {
        $rows = [
            ['name' => 'Gaji', 'icon' => 'wallet', 'type' => 'INCOME'],
            ['name' => 'Bonus', 'icon' => 'gift', 'type' => 'INCOME'],
            ['name' => 'Pendapatan Lain', 'icon' => 'plus', 'type' => 'INCOME'],
            ['name' => 'Transfer Masuk', 'icon' => 'arrow-down', 'type' => 'INCOME'],
            ['name' => 'Makanan', 'icon' => 'utensils', 'type' => 'EXPENSE'],
            ['name' => 'Transportasi', 'icon' => 'car', 'type' => 'EXPENSE'],
            ['name' => 'Belanja', 'icon' => 'bag', 'type' => 'EXPENSE'],
            ['name' => 'Tagihan', 'icon' => 'receipt', 'type' => 'EXPENSE'],
            ['name' => 'Hiburan', 'icon' => 'film', 'type' => 'EXPENSE'],
            ['name' => 'Transfer Keluar', 'icon' => 'arrow-up', 'type' => 'EXPENSE'],
        ];

        foreach ($rows as $row) {
            Category::updateOrCreate(
                ['name' => $row['name'], 'type' => $row['type']],
                $row
            );
        }
    }
}
