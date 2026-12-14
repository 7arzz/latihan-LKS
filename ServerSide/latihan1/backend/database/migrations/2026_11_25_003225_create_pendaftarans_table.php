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
        Schema::create('pendaftarans', function (Blueprint $table) {
            $table->id();

            $table->foreignId('pasien_id')
            ->constrained('pasiens')
            ->cascadeOnDelete();

            $table->foreignId('dokter_id')
                ->constrained('dokters')
                ->cascadeOnDelete();

            $table->date('tanggal_periksa');
            $table->integer('nomor_antrian');
            $table->text('keluhan')->nullable();
            $table->string('status')->default('menunggu');

            $table->unique([
                'dokter_id',
                'tanggal_periksa',
                'nomor_antrian'
            ]);

            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('pendaftarans');
    }
};
