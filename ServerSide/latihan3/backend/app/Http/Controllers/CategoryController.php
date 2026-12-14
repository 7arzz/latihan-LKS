<?php

namespace App\Http\Controllers;

use App\Models\Category;
use Illuminate\Http\Request;

class CategoryController extends Controller
{
    public function index(Request $request)
    {
        $query = Category::query()->orderBy('type')->orderBy('name');

        if ($request->filled('type')) {
            $request->validate(['type' => ['in:INCOME,EXPENSE']]);
            $query->where('type', $request->string('type'));
        }

        return response()->json([
            'status' => 'success',
            'message' => 'Categories retrieved successfully',
            'data' => $query->get(),
        ]);
    }
}
