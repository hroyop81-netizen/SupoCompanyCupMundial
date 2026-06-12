<?php

namespace Database\Factories;

use App\Models\Proveedor;
use Illuminate\Database\Eloquent\Factories\Factory;

class ProveedorFactory extends Factory
{
    protected $model = Proveedor::class;

    public function definition(): array
    {
        return [
            'nit' => $this->faker->unique()->numerify('#########'),
            'full_name' => $this->faker->name(),
            'reason_social' => $this->faker->company() . ' S.R.L.',
        ];
    }
}