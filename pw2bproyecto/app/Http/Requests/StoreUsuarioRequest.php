<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class StoreUsuarioRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'full_name' => 'required|string|max:255',
            'email' => 'required|string|email:rfc,dns|max:255',
            'password'  => 'required|string|min:8',
            'role_id'   => 'required|integer|exists:rols,role_id', // Verifica que el rol exista en la BD
        ];
    }
    public function messages(): array
    {
        return [
            'full_name.required' => 'El nombre completo es obligatorio.',
            'email.required'     => 'El correo electrónico es requerido.',
            'email.email'  => 'El formato del correo electrónico no es válido (ejemplo: usuario@dominio.com).',
            'email.unique' => 'Este correo electrónico ya se encuentra registrado en el sistema.',
            'password.min'       => 'La contraseña debe tener un mínimo de 8 caracteres.',
            'role_id.exists'     => 'El rol asignado no existe en el sistema.'
        ];
    }
}
