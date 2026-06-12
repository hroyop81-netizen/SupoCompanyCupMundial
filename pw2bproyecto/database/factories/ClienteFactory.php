<?php

namespace Database\Factories; 

use App\Models\Cliente;
use App\Models\Usuario;
use Illuminate\Database\Eloquent\Factories\Factory;

class ClienteFactory extends Factory
{
    protected $model = Cliente::class;

    public function definition(): array
    {
        return [
            'user_id' => Usuario::inRandomOrder()->first()->user_id,
            'telefono' => $this->faker->phoneNumber(),
            'direccion' => $this->faker->address(),
            'pais_residencia' => $this->faker->country(),
        ];
    }
}