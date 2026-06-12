<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class StorePoleraRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            // 1. Nombre de la polera: Obligatorio, texto y máximo 255 caracteres
            'polera_name'   => 'required|string|max:255',

            // 2. Número de la polera (Dorsal): Puede ser vacío, pero si se llena debe ser entero entre 0 y 99
            'numero_polera' => 'nullable|integer|min:0|max:99',

            // 3. Tipo / Variante: Obligatorio (ej: "Local", "Visitante", "Alternativa")
            'polera_type'   => 'required|string|max:100',

            // 4. PRECIO: Obligatorio, numérico (acepta decimales) y NO puede ser negativo (mínimo 0)
            'price'         => 'required|numeric|min:0',

            // 5. STOCK ACTUAL: Obligatorio, entero (sin decimales) y NO puede ser negativo (mínimo 0)
            'stock_actual'  => 'required|integer|min:0',

            // 6. STOCK MÍNIMO DE ALERTA: Obligatorio, entero, NO negativo, y MENOR O IGUAL que el stock actual
            'stock_minimo'  => 'required|integer|min:0|lte:stock_actual',

            // 7. Imagen URL: Opcional por si no suben foto de golpe, pero si viene debe ser un formato de imagen válido o texto URL
            'imagen' => 'nullable|file|image|mimes:jpeg,png,jpg,webp|max:2048', // Máximo 2MB

            // 8. Llaves foráneas: Obligatorias y deben existir en sus respectivas tablas y llaves primarias
            'category_id'   => 'required|exists:categorias,category_id',
            'pais_id'       => 'required|exists:paises,pais_id',      // Valida la FK
        ];
    }
    public function messages(): array
    {
        return [
            'polera_name.required' => 'El nombre de la polera es obligatorio.',
            'polera_name.unique'   => '¡Ya existe una polera registrada con ese nombre en el catálogo!',
            'price.required'       => 'El precio del producto es obligatorio.',
            'price.numeric'        => 'El precio debe ser un valor numérico válido.',
            'category_id.exists'   => 'La categoría seleccionada no existe en la base de datos.',
            'pais_id.exists'       => 'El país seleccionado no es válido.'
        ];
    }
}
