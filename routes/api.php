<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\AuthorController;
use App\Http\Controllers\GenreController;
use App\Http\Controllers\BookController;

/*
|--------------------------------------------------------------------------
| API Routes
|--------------------------------------------------------------------------
|
| Semua route API akan otomatis memiliki prefix "/api"
| karena didefinisikan di dalam file api.php
|
*/

// Tes endpoint awal
Route::get('/', function () {
    return response()->json([
        'message' => 'API Laravel Praktikum Migration & Seeder aktif 🚀',
    ]);
});

// Resource routes
Route::apiResource('authors', AuthorController::class);
Route::apiResource('genres', GenreController::class);
Route::apiResource('books', BookController::class);
