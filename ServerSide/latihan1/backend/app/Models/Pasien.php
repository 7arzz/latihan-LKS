<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Pasien extends Model
{
    protected $fillable = [
        'user_id',
        'nomor_rm',
        'nama_pasien',
        'tanggal_lahir',
        'jenis_kelamin',
        'nomor_hp',
        'alamat'
    ];

    protected function casts(): array
    {
        return [
            'tanggal_lahir' => 'date',
        ];
    }

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }
}