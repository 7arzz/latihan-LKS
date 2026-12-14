<?php

use App\Http\Controllers\AuthController;
use App\Http\Controllers\contoh;
use App\Http\Controllers\TaskController;
use Illuminate\Support\Facades\Route;

// Route publik (tidak perlu login / token)
Route::post('/register', [AuthController::class, 'register']);
Route::post('/login', [AuthController::class, 'login']);

// Route khusus yang sudah login (wajib kirim token Sanctum)
Route::middleware('auth:sanctum')->group(function () {
    Route::post('/logout', [AuthController::class, 'logout']);
    Route::apiResource('/tasks', TaskController::class);
});


Route::get('/andaru', [contoh::class,'andaru']);