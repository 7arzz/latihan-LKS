<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Pendaftaran extends Model
{
    protected $fillable = [
        'pasien_id',
        'dokter_id',
        'tanggal_periksa',
        'nomor_antrian',
        'keluhan',
        'status'
    ];

    protected function casts(): array{
        return[
            'tanggal_periksa' => 'date'
        ];
    }

    public function pasien(): BelongsTo{
        return $this -> belongsTo(Pasien::class);   
    }

    public function dokter(): BelongsTo{
        return $this -> belongsTo(Dokter::class);   
    }
}
