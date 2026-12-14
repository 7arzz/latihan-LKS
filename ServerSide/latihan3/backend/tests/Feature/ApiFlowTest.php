<?php

namespace Tests\Feature;

use App\Models\Category;
use Database\Seeders\DatabaseSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class ApiFlowTest extends TestCase
{
    use RefreshDatabase;

    public function test_full_api_contract_flow(): void
    {
        $this->seed(DatabaseSeeder::class);

        // 1. Register & duplicate email check
        $reg = $this->postJson('/api/auth/register', [
            'full_name' => 'Budi Santoso',
            'email' => 'budi@example.com',
            'password' => 'rahasia123',
        ]);
        $reg->assertStatus(201)
            ->assertJsonPath('status', 'success')
            ->assertJsonStructure(['status', 'message', 'data' => ['user', 'token', 'token_type']]);

        $this->postJson('/api/auth/register', [
            'full_name' => 'Budi Duplikat',
            'email' => 'budi@example.com',
            'password' => 'rahasia123',
        ])->assertStatus(422)->assertJsonValidationErrors(['email']);

        // 2. Login & invalid login
        $this->postJson('/api/auth/login', [
            'email' => 'budi@example.com',
            'password' => 'salah123',
        ])->assertStatus(422);

        $login = $this->postJson('/api/auth/login', [
            'email' => 'budi@example.com',
            'password' => 'rahasia123',
        ]);
        $login->assertOk()->assertJsonPath('status', 'success');
        $token = $login->json('data.token');
        $headers = ['Authorization' => "Bearer {$token}"];

        // Unauthenticated check
        $this->getJson('/api/wallets')->assertStatus(401);

        // 3. Reference endpoints
        $this->getJson('/api/currencies', $headers)
            ->assertOk()
            ->assertJsonPath('status', 'success');
        $this->getJson('/api/categories?type=EXPENSE', $headers)
            ->assertOk()
            ->assertJsonPath('status', 'success');

        // 4. Wallets CRUD
        $this->postJson('/api/wallets', ['name' => 'Bad', 'currency_code' => 'XYZ'], $headers)
            ->assertStatus(422)->assertJsonValidationErrors(['currency_code']);

        $w1 = $this->postJson('/api/wallets', ['name' => 'Dompet Utama', 'currency_code' => 'IDR'], $headers)
            ->assertStatus(201)->json('data');
        $w2 = $this->postJson('/api/wallets', ['name' => 'Tabungan', 'currency_code' => 'IDR'], $headers)
            ->assertStatus(201)->json('data');

        $this->getJson('/api/wallets', $headers)->assertOk()->assertJsonCount(2, 'data');
        $this->getJson("/api/wallets/{$w1['id']}", $headers)->assertOk()->assertJsonPath('data.name', 'Dompet Utama');
        $this->putJson("/api/wallets/{$w2['id']}", ['name' => 'Tabungan Baru'], $headers)
            ->assertOk()->assertJsonPath('data.name', 'Tabungan Baru');

        // 5. Transactions CRUD & negative validation
        $gajiCat = Category::where('name', 'Gaji')->first();
        $makanCat = Category::where('name', 'Makanan')->first();

        $this->postJson('/api/transactions', [
            'wallet_id' => $w1['id'],
            'category_id' => $makanCat->id,
            'amount' => 0,
            'date' => '2026-12-31',
        ], $headers)->assertStatus(422);

        $this->postJson('/api/transactions', [
            'wallet_id' => $w1['id'],
            'category_id' => $makanCat->id,
            'amount' => 10000,
            'date' => '31-12-2026',
        ], $headers)->assertStatus(422);

        $this->postJson('/api/transactions', [
            'wallet_id' => $w1['id'],
            'category_id' => $gajiCat->id,
            'amount' => 1000000,
            'date' => '2026-12-01',
            'note' => 'Gaji',
        ], $headers)->assertStatus(201);

        $tx = $this->postJson('/api/transactions', [
            'wallet_id' => $w1['id'],
            'category_id' => $makanCat->id,
            'amount' => 150000,
            'date' => '2026-12-05',
            'note' => 'Makan',
        ], $headers)->assertStatus(201)->json('data');

        $this->getJson("/api/wallets/{$w1['id']}", $headers)
            ->assertOk()
            ->assertJsonPath('data.balance', 850000);

        $this->getJson('/api/transactions?month=12&year=2026&per_page=10', $headers)
            ->assertOk()
            ->assertJsonCount(2, 'data')
            ->assertJsonStructure(['status', 'message', 'data', 'meta' => ['current_page', 'last_page', 'per_page', 'total']]);

        $this->getJson("/api/transactions/{$tx['id']}", $headers)->assertOk();
        $this->putJson("/api/transactions/{$tx['id']}", ['amount' => 200000], $headers)
            ->assertOk()->assertJsonPath('data.amount', 200000);

        // 6. Reports
        $this->getJson('/api/reports/summary-by-category/expense?month=12&year=2026', $headers)
            ->assertOk()
            ->assertJsonPath('data.type', 'EXPENSE')
            ->assertJsonPath('data.summary.0.amount', 200000);

        $this->getJson('/api/reports/summary-by-category/income?month=12&year=2026', $headers)
            ->assertOk()
            ->assertJsonPath('data.type', 'INCOME')
            ->assertJsonPath('data.summary.0.amount', 1000000);

        // 7. Authorization isolation (User B cannot access/modify User A's data)
        $regB = $this->postJson('/api/auth/register', [
            'full_name' => 'Siti',
            'email' => 'siti@example.com',
            'password' => 'rahasia123',
        ])->assertStatus(201);
        $headersB = ['Authorization' => 'Bearer ' . $regB->json('data.token')];

        $this->app['auth']->forgetGuards();
        $this->getJson("/api/wallets/{$w1['id']}", $headersB)->assertStatus(403);
        $this->deleteJson("/api/transactions/{$tx['id']}", [], $headersB)->assertStatus(403);
        $this->postJson('/api/transactions', [
            'wallet_id' => $w1['id'],
            'category_id' => $makanCat->id,
            'amount' => 5000,
            'date' => '2026-12-06',
        ], $headersB)->assertStatus(422);

        // 8. Delete transaction & wallet, then logout
        $this->app['auth']->forgetGuards();
        $this->deleteJson("/api/transactions/{$tx['id']}", [], $headers)->assertOk();
        $this->deleteJson("/api/wallets/{$w2['id']}", [], $headers)->assertOk();
        $this->postJson('/api/auth/logout', [], $headers)->assertOk();

        // Token revoked after logout
        $this->app['auth']->forgetGuards();
        $this->getJson('/api/wallets', $headers)->assertStatus(401);
    }
}
