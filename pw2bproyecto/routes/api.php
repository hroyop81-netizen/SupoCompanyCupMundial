<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\PoleraController;
use App\Http\Controllers\MovimientoController;
use App\Http\Controllers\PaisController;       // <-- Nuevo Controlador
use App\Http\Controllers\CategoriaController;
use App\Http\Controllers\ClienteController;  // <-- Nuevo Controlador
use App\Http\Controllers\PedidoController;
use App\Http\Controllers\RoleController;

Route::post('/login', [AuthController::class, 'login']);
Route::post('/register', [AuthController::class, 'register']);
Route::post('/logout', [AuthController::class, 'logout']);

// --- CRUD ADMINISTRATIVO DE USUARIOS ---
Route::get('/usuarios', [AuthController::class, 'index']);
Route::post('/usuarios', [AuthController::class, 'store']);
Route::get('/usuarios/{id}', [AuthController::class, 'show']);
Route::put('/usuarios/{id}', [AuthController::class, 'update']);
Route::delete('/usuarios/{id}', [AuthController::class, 'destroy']);
Route::get('/roles', [RoleController::class, 'index']);

// --- CRUD COMPLETO DE POLERAS ---
Route::get('/poleras', [PoleraController::class, 'index']);
Route::post('/poleras', [PoleraController::class, 'store']);
Route::get('/poleras/{id}', [PoleraController::class, 'show']);
Route::put('/poleras/{id}', [PoleraController::class, 'update']);
Route::delete('/poleras/{id}', [PoleraController::class, 'destroy']);

// --- CRUD DE PAÍSES (Nuevo) ---
Route::get('/paises', [PaisController::class, 'index']);         // Listar países (ya lo usabas en el buscador)
Route::post('/paises', [PaisController::class, 'store']);       // Agregar país
Route::get('/paises/{id}', [PaisController::class, 'show']);     // Obtener un país específico
Route::put('/paises/{id}', [PaisController::class, 'update']);   // Editar país
Route::delete('/paises/{id}', [PaisController::class, 'destroy']); // Eliminar país (Opcional)

// --- CRUD DE CATEGORÍAS / MUNDIALES (Nuevo) ---
Route::get('/categorias', [CategoriaController::class, 'index']);       // Listar categorías
Route::post('/categorias', [CategoriaController::class, 'store']);     // Agregar categoría
Route::get('/categorias/{id}', [CategoriaController::class, 'show']);   // Obtener una categoría
Route::put('/categorias/{id}', [CategoriaController::class, 'update']); // Editar categoría
Route::delete('/categorias/{id}', [CategoriaController::class, 'destroy']); // Eliminar categoría

// --- BITÁCORA DE MOVIMIENTOS DE INVENTARIO ---
Route::get('/movimientos', [MovimientoController::class, 'index']);
Route::post('/movimientos', [MovimientoController::class, 'store']);
Route::get('/movimientos/{id}', [MovimientoController::class, 'show']);
Route::put('/movimientos/{id}', [MovimientoController::class, 'update']);
Route::delete('/movimientos/{id}', [MovimientoController::class, 'destroy']);

Route::get('/clientes/{user_id}', [ClienteController::class, 'show']);
Route::post('/clientes', [ClienteController::class, 'storeOrUpdate']);

Route::post('/pedidos/solicitar', [PedidoController::class, 'solicitar']);
Route::get('/pedidos/estado/{id}', [PedidoController::class, 'obtenerEstado']);

// Endpoints para el Operador
Route::get('/pedidos/pendientes', [PedidoController::class, 'pendientes']);
Route::post('/pedidos/responder/{id}', [PedidoController::class, 'responder']);

// Categorías
Route::get('/categorias', [CategoriaController::class, 'index']);
Route::post('/pedidos/pagar/{id}', [PedidoController::class, 'pagar']);
