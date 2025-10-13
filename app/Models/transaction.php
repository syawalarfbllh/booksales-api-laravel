<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class Transaction extends Model
{
    use HasFactory;

    protected $table = 'transactions';
    protected $fillable = [
        'book_id',
        'user_id',
        'quantity',
        'total_price',
        'transaction_date'
    ];
    public $timestamps = false;

    // Relasi ke Book
    public function book()
    {
        return $this->belongsTo(Book::class, 'book_id');
    }

    // Relasi ke User (pakai model bawaan Laravel)
    public function user()
    {
        return $this->belongsTo(User::class, 'user_id');
    }
}
