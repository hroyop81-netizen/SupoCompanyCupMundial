<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Pedido;

class PedidoController extends Controller
{
    // Llamado por el cliente
    public function solicitar(Request $request)
    {
        try {
            $pedido = Pedido::create([
                'user_id' => $request->user_id,
                'detalle_items' => json_encode($request->items),
                'estado' => 'PENDIENTE',
                'motivo_rechazo' => '' // <--- Cambiado de null a '' (string vacío)
            ]);

            return response()->json(['pedido_id' => $pedido->id, 'message' => 'Pedido en espera'], 200);
        } catch (\Exception $e) {
            return response()->json(['message' => 'Error al crear pedido', 'error' => $e->getMessage()], 500);
        }
    }

    // Llamado por el operador
    public function pendientes()
    {
        $pedidos = Pedido::where('estado', 'PENDIENTE')->get();
        return response()->json([
            'status' => true,
            'data' => $pedidos
        ]);
    }

    public function obtenerEstado($id)
    {
        $pedido = Pedido::find($id);
        if (!$pedido) return response()->json(['status' => false, 'message' => 'No encontrado'], 404);

        return response()->json([
            'status' => true,
            'estado' => $pedido->estado
        ]);
    }

    public function responder(Request $request, $id)
    {
        try {
            $pedido = Pedido::find($id);
            if (!$pedido) {
                return response()->json(['message' => 'Pedido no encontrado'], 404);
            }

            $estado = $request->input('estado');
            $pedido->estado = $estado;

            // Si es rechazado guardamos el motivo, si no, lo dejamos vacío
            if ($estado === 'RECHAZADO') {
                $pedido->motivo_rechazo = $request->input('motivo_rechazo', 'Sin motivo');
            } else {
                $pedido->motivo_rechazo = ''; 
            }

            $pedido->save();

            return response()->json(['message' => 'Estado actualizado exitosamente']);
        } catch (\Exception $e) {
            return response()->json([
                'message' => 'Error en el servidor',
                'error' => $e->getMessage()
            ], 500);
        }
    }
    // Agrega esto dentro de tu clase PedidoController
    public function pagar($id)
    {
        $pedido = Pedido::find($id);
        
        if (!$pedido) {
            return response()->json(['message' => 'Pedido no encontrado'], 404);
        }

        // Cambiamos el estado a PAGADO
        $pedido->estado = 'PAGADO';
        $pedido->save();

        return response()->json([
            'status' => true, 
            'message' => 'Pedido marcado como pagado exitosamente'
        ]);
    }
}