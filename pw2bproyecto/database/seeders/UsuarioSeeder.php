<?php

namespace Database\Seeders;

use App\Models\Usuario;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class UsuarioSeeder extends Seeder
{
    public function run(): void
    {
        // 1. Crear el Administrador del Sistema (Role_id = 1)
        Usuario::create([
            'full_name' => 'Alexander Nina (Admin)',
            'email' => 'adminAN@soupcompany.com',
            'password' => Hash::make('admin123'), 
            'role_id' => 1
        ]);
        // 2. Crear el Operador de Almacén (Role_id = 2)
        Usuario::create([
            'full_name' => 'Denis Medrano (Operador)',
            'email' => 'operadorDN@soupcompany.com',
            'password' => Hash::make('operador123'),
            'role_id' => 2
        ]);
        Usuario::create([
            'full_name'=> 'Pepito',
            'email'=> 'pepito@gmail.com',
            'password'=> Hash::make('pepito123'),
            'role_id'=> 3
        ]);
    }
}