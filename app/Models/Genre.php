<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class Genre extends Model
{
    use HasFactory;

    protected $table = 'genres';
    protected $fillable = ['name', 'description'];
    public $timestamps = false;

    // Relasi ke Book
    public function books()
    {
        return $this->hasMany(Book::class, 'genre_id');
    }
}
