<?php

namespace Database\Seeders;

use App\Models\Rol;
use Illuminate\Database\Seeder;

class RolSeeder extends Seeder
{
    public function run(): void
    {
        Rol::create([
            'role_name' => 'Administrador',
            'role_description' => 'Acceso total al control de inventarios, reportes y gestión de usuarios.'
        ]);

        Rol::create([
            'role_name' => 'Operador',
            'role_description' => 'Encargado de registrar entradas y salidas de poleras en el almacén.'
        ]);

        Rol::create([
            'role_name' => 'Cliente',
            'role_description'=> 'Acceso limitado a la tienda (pedido y vista de poleras)'
        ]);
    }
}