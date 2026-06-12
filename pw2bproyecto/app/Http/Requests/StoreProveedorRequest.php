<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class StoreProveedorRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'nit'           => 'required|string|max:20|unique:proveedores,nit', // Evita NITs duplicados
            'full_name'     => 'required|string|max:255',
            'reason_social' => 'required|string|max:255',
        ];
    }
}