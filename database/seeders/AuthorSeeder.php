<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class AuthorSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        \App\Models\Author::insert([
            ['name' => 'Tere Liye', 'bio' => 'Penulis novel Indonesia terkenal.'],
            ['name' => 'Andrea Hirata', 'bio' => 'Penulis Laskar Pelangi.'],
            ['name' => 'Dee Lestari', 'bio' => 'Penulis dan musisi Indonesia.'],
            ['name' => 'Habiburrahman El Shirazy', 'bio' => 'Penulis Ayat-Ayat Cinta.'],
            ['name' => 'Ahmad Fuadi', 'bio' => 'Penulis Negeri 5 Menara.'],
        ]);
    }
}
