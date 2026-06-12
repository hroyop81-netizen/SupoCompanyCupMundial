<?php

namespace Database\Factories;

use App\Models\MovimientoInventario;
use App\Models\Usuario;
use App\Models\Polera;
use Illuminate\Database\Eloquent\Factories\Factory;


class MovimientoInventarioFactory extends Factory
{
    // 1. Le indicamos explícitamente a qué modelo pertenece este Factory
    protected $model = MovimientoInventario::class;

    public function definition(): array
    {
        // 2. Lógica de negocio: 50% de probabilidad de que sea Entrada (true) o Salida (false)
        $esEntrada = $this->faker->boolean(50);

        // 3. Inventamos una cantidad aleatoria de poleras para el movimiento (entre 2 y 12)
        $cantidad = $this->faker->numberBetween(2, 12);

        // 4. Jalamos una polera al azar de las que YA existen en el PoleraSeeder
        $polera = Polera::inRandomOrder()->first();

        // Si por algún motivo no hay poleras, ponemos un precio base de 350 Bs.
        $precioPolera = $polera ? $polera->price : 350.00;

        // 5. Retornamos el array con las columnas exactas de tu migración
        return [
            'polera_id' => Polera::inRandomOrder()->first()->polera_id,
            'user_id' => Usuario::inRandomOrder()->first()->user_id,
            'quantity' => $this->faker->numberBetween(-10, 10),
            'sale_price' => $this->faker->randomFloat(2, 100, 500),
            'purchase_price' => $this->faker->randomFloat(2, 50, 200),

            // ¡ESTA LÍNEA ES LA CLAVE!
            'cliente_id' => \App\Models\Cliente::inRandomOrder()->first()->cliente_id,
        ];
    }
}
