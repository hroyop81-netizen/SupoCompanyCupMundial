<?php

namespace App\Http\Controllers;

use App\Models\MovimientoInventario;
use App\Http\Requests\StoreMovimientoRequest;
use Illuminate\Http\Request;
use App\Models\Polera;

class MovimientoController extends Controller
{
    // Listar todo el historial de movimientos
    public function index()
    {
        $movimientos = MovimientoInventario::with(['usuario', 'polera'])->get();
        return response()->json([
            'status' => true,
            'data' => $movimientos
        ], 201);
    }

    // Asentar una nueva Entrada o Salida de mercancía
    public function store(Request $request)
    {
        // 1. Validar
        $data = $request->validate([
            'polera_id' => 'required',
            'cliente_id' => 'required', // Ahora recibimos el cliente
            'quantity' => 'required',   // Negativo: ej -1
            'sale_price' => 'required',
        ]);
        
        dd($data);
        // 2. Registrar el movimiento
        $movimiento = MovimientoInventario::create($data);

        // 3. Descontar del stock real de la polera
        $polera = Polera::find($data['polera_id']);
        $polera->stock_actual += $data['quantity']; // Sumar un negativo es restar
        $polera->save();

        return response()->json(['message' => 'Compra exitosa y stock actualizado']);
    }

    // Consultar una transacción específica
    public function show($id)
    {
        $movimiento = MovimientoInventario::with(['usuario', 'polera'])->find($id);
        if (!$movimiento) {
            return response()->json(['status' => false, 'message' => 'Movimiento no registrado.'], 404);
        }
        return response()->json(['status' => true, 'data' => $movimiento], 201);
    }

    // Corregir un registro de la bitácora
    public function update(Request $request, $id)
    {
        $movimiento = MovimientoInventario::find($id);
        if (!$movimiento) {
            return response()->json(['status' => false, 'message' => 'Movimiento no registrado.'], 404);
        }

        $movimiento->update($request->all());
        return response()->json([
            'status' => true,
            'message' => 'Movimiento corregido en el sistema.',
            'data' => $movimiento
        ], 201);
    }

    // Anular una transacción (Dispara el trigger de reversión en MySQL)
    public function destroy($id)
    {
        $movimiento = MovimientoInventario::find($id);
        if (!$movimiento) {
            return response()->json(['status' => false, 'message' => 'Movimiento no registrado.'], 404);
        }
        $movimiento->delete();
        return response()->json([
            'status' => true,
            'message' => 'Movimiento anulado del historial.'
        ], 201);
    }
}
