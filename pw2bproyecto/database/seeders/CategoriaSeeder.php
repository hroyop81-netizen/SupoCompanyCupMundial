<?php

namespace Database\Seeders;

use App\Models\Categoria;
use Illuminate\Database\Seeder;

class CategoriaSeeder extends Seeder
{
    public function run(): void
    {
        $categorias = [
            'Mundial 2010', 
            'Mundial 2014', 
            'Mundial 2018', 
            'Mundial 2022',
            'Mundial 2026'
        ];

        foreach ($categorias as $cat) {
            Categoria::create(['category_name' => $cat]);
        }
    }
}