<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Book extends Model
{
    use HasFactory;

    protected $fillable = [
        'title',
        'description',
        'price',
        'author_id',
        'genre_id', // tambahkan ini juga
    ];

    // Relasi ke Author (buku dimiliki oleh satu penulis)
    public function author()
    {
        return $this->belongsTo(Author::class);
    }

    // Relasi ke Genre (buku memiliki satu genre)
    public function genre()
    {
        return $this->belongsTo(Genre::class);
    }
}
