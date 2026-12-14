<?php

namespace Tests\Feature;

use App\Models\Category;
use App\Models\User;
use App\Models\Wallet;
use Database\Seeders\CategorySeeder;
use Database\Seeders\CurrencySeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class PintarMenabungTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();
        $this->seed([CurrencySeeder::class, CategorySeeder::class]);
    }

    public function test_guest_is_redirected_to_login(): void
    {
        $this->get('/')->assertRedirect('/login');
        $this->get('/login')->assertOk()->assertSee('Masuk ke akun');
        $this->get('/register')->assertOk()->assertSee('Buat akun baru');
    }

    public function test_user_can_register_login_and_logout(): void
    {
        $response = $this->post('/register', [
            'name' => 'Budi Santoso',
            'email' => 'budi@contoh.id',
            'password' => 'rahasia123',
            'password_confirmation' => 'rahasia123',
        ]);

        $response->assertRedirect('/');
        $this->assertAuthenticated();

        $this->post('/logout')->assertRedirect('/login');
        $this->assertGuest();

        $this->post('/login', [
            'email' => 'budi@contoh.id',
            'password' => 'rahasia123',
        ])->assertRedirect('/');
        $this->assertAuthenticated();
    }

    public function test_user_can_manage_wallets_transactions_and_transfers(): void
    {
        $user = User::factory()->create();
        $this->actingAs($user);

        // Create two wallets
        $this->post('/wallets', [
            'name' => 'Dompet Utama',
            'currency_code' => 'IDR',
        ])->assertRedirect('/');

        $this->post('/wallets', [
            'name' => 'Tabungan',
            'currency_code' => 'IDR',
        ])->assertRedirect('/');

        $utama = Wallet::where('name', 'Dompet Utama')->firstOrFail();
        $tabungan = Wallet::where('name', 'Tabungan')->firstOrFail();

        $gaji = Category::where('name', 'Gaji')->firstOrFail();
        $makanan = Category::where('name', 'Makanan')->firstOrFail();

        $today = now()->toDateString();

        // Add income & expense
        $this->post('/transactions', [
            'wallet_id' => $utama->id,
            'category_id' => $gaji->id,
            'amount' => 1000000,
            'date' => $today,
            'note' => 'Gaji',
        ])->assertRedirect('/');

        $this->post('/transactions', [
            'wallet_id' => $utama->id,
            'category_id' => $makanan->id,
            'amount' => 200000,
            'date' => $today,
            'note' => 'Makan',
        ])->assertRedirect('/');

        $this->assertSame(800000, $utama->fresh()->balance);

        // Transfer 300.000 from Utama to Tabungan
        $this->post('/wallets/transfer', [
            'from_wallet_id' => $utama->id,
            'to_wallet_id' => $tabungan->id,
            'amount' => 300000,
        ])->assertRedirect('/');

        $this->assertSame(500000, $utama->fresh()->balance);
        $this->assertSame(300000, $tabungan->fresh()->balance);

        // Overview & Wallet Detail render properly
        $this->get('/')->assertOk()
            ->assertSee('Dompet Utama')
            ->assertSee('Rp 800.000');

        $this->get("/wallets/{$utama->id}")->assertOk()
            ->assertSee('Dompet Utama')
            ->assertSee('Makanan');

        // Rename wallet
        $this->put("/wallets/{$tabungan->id}", ['name' => 'Tabungan Darurat'])
            ->assertRedirect();
        $this->assertSame('Tabungan Darurat', $tabungan->fresh()->name);

        // Empty name deletes wallet
        $this->put("/wallets/{$tabungan->id}", ['name' => '   '])
            ->assertRedirect('/');
        $this->assertDatabaseMissing('wallets', ['id' => $tabungan->id]);
    }

    public function test_user_cannot_access_other_users_wallet(): void
    {
        $owner = User::factory()->create();
        $intruder = User::factory()->create();

        $wallet = Wallet::create([
            'user_id' => $owner->id,
            'name' => 'Rahasia',
            'currency_code' => 'IDR',
        ]);

        $this->actingAs($intruder)
            ->get("/wallets/{$wallet->id}")
            ->assertForbidden();
    }
}
