<?php

namespace App\Http\Controllers;

use App\Models\Author;
use Illuminate\Http\Request;

class AuthorController extends Controller
{
    // GET /api/authors
    public function index()
    {
        $authors = Author::with('books')->get();
        return response()->json([
            'success' => true,
            'message' => 'Daftar Penulis',
            'data' => $authors
        ]);
    }

    // GET /api/authors/{id}
    public function show($id)
    {
        $author = Author::with('books')->find($id);
        if (!$author) {
            return response()->json(['success' => false, 'message' => 'Penulis tidak ditemukan'], 404);
        }
        return response()->json([
            'success' => true,
            'message' => 'Detail Penulis',
            'data' => $author
        ]);
    }
}

