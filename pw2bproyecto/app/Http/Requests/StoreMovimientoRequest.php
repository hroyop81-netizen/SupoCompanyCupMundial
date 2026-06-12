<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class StoreMovimientoRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'quantity'       => 'required|integer|not_in:0', // No se permiten movimientos de 0 productos
            'purchase_price' => 'nullable|numeric|min:0',   // Requerido solo si entra stock
            'sale_price'     => 'nullable|numeric|min:0',   // Requerido solo si es venta
            'user_id'        => 'required|integer|exists:usuarios,user_id',
            'polera_id'      => 'required|integer|exists:poleras,polera_id',
        ];
    }
    public function messages(): array
    {
        return [
            'quantity.required' => 'La cantidad del movimiento es obligatoria.',
            'quantity.integer'  => 'La cantidad debe ser un número entero.',
            'user_id.exists'    => 'El usuario que opera la transacción no está registrado.',
            'polera_id.exists'  => 'La polera seleccionada no existe en el catálogo de productos.'
        ];
    }
}