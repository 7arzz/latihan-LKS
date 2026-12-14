<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Pemeriksaan extends Model
{
    protected $fillable = [
        'pendaftaran_id',
        'diagnosa',
        'tindakan',
        'catatan'
    ];

    public function pendaftaran():BelongsTo{
        return $this->belongsTo(Pendaftaran::class);
    }
}
