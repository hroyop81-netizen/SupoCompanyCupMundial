<?php

namespace App\Http\Controllers;

use App\Models\Pais; // Asegúrate de tener este modelo creado apuntando a tu clave primaria 'pais_id'
use Illuminate\Http\Request;

class PaisController extends Controller
{
    // Listar todos los países ordenados alfabéticamente
    public function index()
    {
        $paises = Pais::orderBy('pais_name', 'asc')->get();
        return response()->json($paises, 200); // Retorna directo el array o puedes envolverlo en ['data' => $paises]
    }

    // Agregar un nuevo País con validaciones
    public function store(Request $request)
    {
        $fields = $request->validate([
            'pais_name'  => 'required|string|max:100|unique:paises,pais_name',
            'codigo_iso' => 'nullable|string|max:10'
        ]);

        $pais = Pais::create([
            'pais_name'  => $fields['pais_name'],
            'codigo_iso' => strtoupper($fields['codigo_iso'] ?? '')
        ]);

        return response()->json([
            'status' => true,
            'message' => '¡País agregado exitosamente!',
            'data' => $pais
        ], 201);
    }

    // Mostrar un país específico
    public function show($id)
    {
        // Si tu modelo usa 'pais_id' como primary key, find() lo buscará correctamente
        $pais = Pais::find($id);
        if (!$pais) {
            return response()->json(['status' => false, 'message' => 'El país no existe.'], 404);
        }
        return response()->json(['status' => true, 'data' => $pais], 200);
    }

    // Editar / Actualizar un país
    public function update(Request $request, $id)
    {
        $pais = Pais::find($id);
        if (!$pais) {
            return response()->json(['status' => false, 'message' => 'El país no existe.'], 404);
        }

        $fields = $request->validate([
            'pais_name'  => 'required|string|max:100|unique:paises,pais_name,' . $id . ',pais_id',
            'codigo_iso' => 'nullable|string|max:10'
        ]);

        $pais->update([
            'pais_name'  => $fields['pais_name'],
            'codigo_iso' => strtoupper($fields['codigo_iso'] ?? $pais->codigo_iso)
        ]);

        return response()->json([
            'status' => true,
            'message' => 'País actualizado con éxito.',
            'data' => $pais
        ], 200);
    }

    // Eliminar un país
    public function destroy($id)
    {
        $pais = Pais::find($id);
        if (!$pais) {
            return response()->json(['status' => false, 'message' => 'El país no existe.'], 404);
        }
        
        $pais->delete();
        return response()->json([
            'status' => true,
            'message' => 'País eliminado correctamente.'
        ], 200);
    }
}