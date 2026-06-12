<?php

namespace App\Http\Controllers;

use App\Models\Cliente;
use Illuminate\Http\Request;

class ClienteController extends Controller
{
    // Obtener datos del cliente logueado
    public function show($user_id)
    {
        $cliente = Cliente::where('user_id', $user_id)->first();
        return response()->json(['status' => true, 'data' => $cliente]);
    }

    // Actualizar o crear los datos del cliente
    public function storeOrUpdate(Request $request)
    {
        $data = $request->validate([
            'user_id' => 'required',
            'telefono' => 'required',
            'direccion' => 'required',
            'pais_residencia' => 'required'
        ]);

        $cliente = Cliente::updateOrCreate(
            ['user_id' => $data['user_id']],
            $data
        );

        return response()->json(['status' => true, 'message' => 'Perfil de cliente actualizado', 'data' => $cliente]);
    }
}
