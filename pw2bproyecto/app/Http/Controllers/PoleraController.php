<?php

namespace App\Http\Controllers;

use App\Models\Polera;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class PoleraController extends Controller
{
    // Listar todo con relaciones
    public function index()
    {
        $poleras = Polera::with(['pais', 'categoria'])->get();
        return response()->json(['status' => true, 'data' => $poleras], 200);
    }

    // Guardar nueva polera
    public function store(Request $request)
    {
        $fields = $request->validate([
            'polera_name'   => 'required|string|max:255|unique:poleras,polera_name',
            'numero_polera' => 'nullable|integer|min:0|max:99',
            'polera_type'   => 'required|string|max:100',
            'price'         => 'required|numeric|min:0',
            'stock_actual'  => 'required|integer|min:0',
            'stock_minimo'  => 'required|integer|min:0|lte:stock_actual',
            'imagen'        => 'nullable|file|image|mimes:jpeg,png,jpg|max:2048',
            'category_id'   => 'required|exists:categorias,category_id',
            'pais_id'       => 'required|exists:paises,pais_id',
        ]);

        if ($request->hasFile('imagen')) {
            $fields['imagen_url'] = $request->file('imagen')->store('poleras', 'public');
        }

        $polera = Polera::create($fields);

        return response()->json([
            'status' => true, 
            'message' => '¡Prenda creada con éxito!', 
            'data' => $polera
        ], 201);
    }

    // Actualizar polera existente
    public function update(Request $request, $id)
    {
        $polera = Polera::find($id);
        if (!$polera) return response()->json(['status' => false, 'message' => 'No encontrada'], 404);

        $fields = $request->validate([
            'polera_name'   => 'sometimes|string|max:255|unique:poleras,polera_name,' . $id . ',polera_id',
            'numero_polera' => 'sometimes|integer|min:0|max:99',
            'polera_type'   => 'sometimes|string|max:100',
            'price'         => 'sometimes|numeric|min:0',
            'stock_actual'  => 'sometimes|integer|min:0',
            'stock_minimo'  => 'sometimes|integer|min:0|lte:stock_actual',
            'imagen'        => 'nullable|file|image|mimes:jpeg,png,jpg|max:2048',
            'category_id'   => 'sometimes|exists:categorias,category_id',
            'pais_id'       => 'sometimes|exists:paises,pais_id',
        ]);

        if ($request->hasFile('imagen')) {
            // Borrar imagen vieja si existe
            if ($polera->imagen_url) Storage::disk('public')->delete($polera->imagen_url);
            $fields['imagen'] = $request->file('imagen')->store('poleras', 'public');
        }

        $polera->update($fields);

        return response()->json([
            'status' => true, 
            'message' => '¡Prenda actualizada!', 
            'data' => $polera
        ], 200);
    }

    // Eliminar
    public function destroy($id)
    {
        $polera = Polera::find($id);
        if (!$polera) return response()->json(['status' => false, 'message' => 'No encontrada'], 404);
        
        if ($polera->imagen_url) Storage::disk('public')->delete($polera->imagen);
        $polera->delete();

        return response()->json(['status' => true, 'message' => 'Eliminada correctamente'], 200);
    }
}