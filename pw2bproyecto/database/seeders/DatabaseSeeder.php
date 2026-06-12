<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Proveedor;
use App\Models\Usuario;
use App\Models\Polera;
use App\Models\MovimientoInventario;


class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        // 1. PRIMER NIVEL: Carga de catálogos independientes
        $this->call([
            RolSeeder::class,
            CategoriaSeeder::class,
            PaisSeeder::class,
        ]);

        // 2. SEGUNDO NIVEL: Entidades fijas con datos reales e históricos
        $this->call([
            UsuarioSeeder::class,
            PoleraSeeder::class,
        ]);

        // 3. TERCER NIVEL: Factories de apoyo para simulación de volumen
        // Creamos 8 proveedores mayoristas ficticios para SoupCompany
        $proveedores = Proveedor::factory(8)->create();

        // Opcional: Creamos 4 usuarios extra aleatorios (simulando registros de la App)
        Usuario::factory(4)->create();

        // 4. CUARTO NIVEL: Poblar la tabla pivote de la relación Muchos a Muchos (N:M)
        $poleras = Polera::all();
        foreach ($poleras as $polera) {
            // Le asignamos entre 1 y 2 proveedores al azar a cada polera real
            $proveedoresAsignados = $proveedores->random(rand(1, 2));

            foreach ($proveedoresAsignados as $proveedor) {
                $polera->proveedores()->attach($proveedor->proveedor_id, [
                    'purchase_price' => round($polera->price * 0.65, 2), // El costo de fábrica es el 65% del PVP
                    'created_at' => now(),
                    'updated_at' => now(),
                ]);
            }
        }

        \App\Models\Cliente::factory(10)->create();

        // 4. Ahora sí, creamos los movimientos
        MovimientoInventario::factory(40)->create();
    }
}
