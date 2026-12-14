<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\poli;

    class PoliController extends Controller
    {
        
        public function index()
        {
            $polis = poli::all();

            return response()->json([
                'success' => true,
                'message' => 'berhasil mendapatkan data',
                'data' => $polis
            ],200);
        }

        public function store(Request $request)
        {
            $validated = $request->validate([
                'nama_poli' => 'required|string|max:50',
                'deskripsi' => 'nullable|string',
                'status' => 'boolean'
            ]);

            $poli = Poli::create($validated);

            return response()->json([
                'success' => true,
                'message' => 'data berhasil disimpan',
                'data' => $poli
            ],201);
        }

        public function show(string $id)
        {
            //
        }

        public function update(Request $request, string $id)
        {
            //
        }

        public function destroy(string $id)
        {
            //
        }

    }
