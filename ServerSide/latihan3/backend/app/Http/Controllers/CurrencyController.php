<?php

namespace App\Http\Controllers;

use App\Models\Currency;

class CurrencyController extends Controller
{
    public function index()
    {
        return response()->json([
            'status' => 'success',
            'message' => 'Currencies retrieved successfully',
            'data' => Currency::orderBy('code')->get(),
        ]);
    }
}
