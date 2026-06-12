<?php

namespace App\Http\Controllers;

use App\Models\Categoria; // Asegúrate de que el modelo tenga protected $primaryKey = 'category_id';
use Illuminate\Http\Request;

class CategoriaController extends Controller
{
    // Listar todas las categorías / mundiales
    public function index()
    {
        $categorias = Categoria::orderBy('category_id', 'asc')->get();
        return response()->json([
            'status' => true,
            'data' => $categorias
        ], 200);
    }

    // Guardar una nueva edición o categoría
    public function store(Request $request)
    {
        $fields = $request->validate([
            'category_name' => 'required|string|max:100|unique:categorias,category_name'
        ]);

        $categoria = Categoria::create([
            'category_name' => $fields['category_name']
        ]);

        return response()->json([
            'status' => true,
            'message' => '¡Nueva categoría/mundial guardado con éxito!',
            'data' => $categoria
        ], 201);
    }

    // Mostrar una categoría específica
    public function show($id)
    {
        $categoria = Categoria::find($id);
        if (!$categoria) {
            return response()->json(['status' => false, 'message' => 'La categoría no existe.'], 404);
        }
        return response()->json(['status' => true, 'data' => $categoria], 200);
    }

    // Editar una categoría existente
    public function update(Request $request, $id)
    {
        $categoria = Categoria::find($id);
        if (!$categoria) {
            return response()->json(['status' => false, 'message' => 'La categoría no existe.'], 404);
        }

        $fields = $request->validate([
            'category_name' => 'required|string|max:100|unique:categorias,category_name,' . $id . ',category_id'
        ]);

        $categoria->update([
            'category_name' => $fields['category_name']
        ]);

        return response()->json([
            'status' => true,
            'message' => 'Categoría actualizada con éxito.',
            'data' => $categoria
        ], 200);
    }

    // Eliminar una categoría
    public function destroy($id)
    {
        $categoria = Categoria::find($id);
        if (!$categoria) {
            return response()->json(['status' => false, 'message' => 'La categoría no existe.'], 404);
        }

        $categoria->delete();
        return response()->json([
            'status' => true,
            'message' => 'Categoría removida del sistema.'
        ], 200);
    }
}