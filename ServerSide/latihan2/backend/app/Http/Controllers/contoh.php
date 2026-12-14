<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

class contoh extends Controller
{
    public function andaru(){
        $siswa = array('nama' => 'Andaru', 'kelas' => 'XI RPL', 'umur' => 17);


        return response()->json($siswa);
    }
}
