<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class Book extends Model
{
    use HasFactory;

    protected $table = 'books';
    protected $fillable = [
        'title',
        'author_id',
        'genre_id',
        'price',
        'stock',
        'cover',
        'description'
    ];
    public $timestamps = false;

    // Relasi ke Author
    public function author()
    {
        return $this->belongsTo(Author::class, 'author_id');
    }

    // Relasi ke Genre
    public function genre()
    {
        return $this->belongsTo(Genre::class, 'genre_id');
    }

    // Relasi ke Transaction
    public function transactions()
    {
        return $this->hasMany(Transaction::class, 'book_id');
    }
}
