<?php

namespace Database\Seeders;

use App\Models\Category;
use App\Models\Transaction;
use App\Models\User;
use App\Models\Wallet;
use Illuminate\Database\Seeder;

class DemoUserSeeder extends Seeder
{
    public function run(): void
    {
        $user = User::updateOrCreate(
            ['email' => 'rani@contoh.id'],
            [
                'name' => 'Rani Pratama',
                'password' => '123456',
            ]
        );

        if ($user->wallets()->exists()) {
            return;
        }

        $utama = Wallet::create([
            'user_id' => $user->id,
            'name' => 'Dompet Utama',
            'currency_code' => 'IDR',
        ]);

        $tabungan = Wallet::create([
            'user_id' => $user->id,
            'name' => 'Tabungan',
            'currency_code' => 'IDR',
        ]);

        $dollar = Wallet::create([
            'user_id' => $user->id,
            'name' => 'Dollar',
            'currency_code' => 'USD',
        ]);

        $categories = Category::pluck('id', 'name');
        $today = now();
        $ym = $today->format('Y-m');

        $rows = [
            [$utama->id, 'Gaji', 5000000, "{$ym}-01", 'Gaji bulanan'],
            [$utama->id, 'Makanan', 185000, "{$ym}-02", 'Makan siang & kopi'],
            [$utama->id, 'Transportasi', 120000, "{$ym}-03", 'Bensin dan parkir'],
            [$utama->id, 'Belanja', 320000, "{$ym}-04", 'Belanja kebutuhan rumah'],
            [$utama->id, 'Tagihan', 350000, "{$ym}-05", 'Tagihan internet'],
            [$utama->id, 'Hiburan', 75000, "{$ym}-06", 'Langganan streaming'],
            [$tabungan->id, 'Bonus', 1850000, "{$ym}-02", 'Bonus proyek'],
            [$dollar->id, 'Pendapatan Lain', 20, "{$ym}-03", 'Freelance desain'],
        ];

        foreach ($rows as [$walletId, $catName, $amount, $date, $note]) {
            if (! isset($categories[$catName])) {
                continue;
            }

            Transaction::create([
                'wallet_id' => $walletId,
                'category_id' => $categories[$catName],
                'amount' => $amount,
                'date' => $date,
                'note' => $note,
            ]);
        }
    }
}
