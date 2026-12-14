<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class poli extends Model
{
    protected $table = 'polis';

    protected $fillable = [
        'nama_poli',
        'deskripsi',
        'status'
    ];

    protected function casts(): array{
        return[
            'status'=>'boolean',
        ];
    }
}
