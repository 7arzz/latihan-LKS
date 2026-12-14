<?php

namespace Database\Seeders;

use App\Models\Currency;
use Illuminate\Database\Seeder;

class CurrencySeeder extends Seeder
{
    public function run(): void
    {
        $rows = [
            ['name' => 'Rupiah', 'symbol' => 'Rp', 'code' => 'IDR'],
            ['name' => 'US Dollar', 'symbol' => '$', 'code' => 'USD'],
        ];

        foreach ($rows as $row) {
            Currency::updateOrCreate(['code' => $row['code']], $row);
        }
    }
}
