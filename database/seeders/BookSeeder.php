<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class BookSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        \App\Models\Book::insert([
            ['title' => 'Rindu', 'description' => 'Novel religi karya Tere Liye.', 'price' => 85000, 'author_id' => 1, 'genre_id' => 1],
            ['title' => 'Laskar Pelangi', 'description' => 'Kisah inspiratif dari Belitung.', 'price' => 95000, 'author_id' => 2, 'genre_id' => 2],
            ['title' => 'Perahu Kertas', 'description' => 'Novel romantis karya Dee Lestari.', 'price' => 78000, 'author_id' => 3, 'genre_id' => 3],
            ['title' => 'Ayat-Ayat Cinta', 'description' => 'Kisah cinta bernuansa islami.', 'price' => 99000, 'author_id' => 4, 'genre_id' => 4],
            ['title' => 'Negeri 5 Menara', 'description' => 'Kisah inspiratif kehidupan santri.', 'price' => 87000, 'author_id' => 5, 'genre_id' => 5],
        ]);
    }
}
