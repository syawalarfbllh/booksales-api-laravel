<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class GenreSeeder extends Seeder
{
    public function run(): void
    {
        DB::table('genres')->insert([
            [
                'name' => 'Fiksi',
                'description' => 'Cerita rekaan atau khayalan yang dibuat oleh penulis.',
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'name' => 'Non-Fiksi',
                'description' => 'Buku yang berisi fakta, informasi, atau kejadian nyata.',
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'name' => 'Edukasi',
                'description' => 'Buku yang bertujuan memberikan pengetahuan atau pelajaran.',
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'name' => 'Teknologi',
                'description' => 'Buku yang membahas perkembangan teknologi dan sains.',
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'name' => 'Religi',
                'description' => 'Buku yang membahas tentang keagamaan dan spiritualitas.',
                'created_at' => now(),
                'updated_at' => now(),
            ],
        ]);
    }
}
