<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\BookController;
use App\Http\Controllers\AuthorController;


Route::get('/', function () {
    return response()->json([
        'message' => 'Welcome to the Book & Author API',
        'version' => '1.0',
        'docs' => url('/api/books')
    ]);
});
