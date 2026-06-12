<?php

namespace App\Http\Controllers;

use App\Models\Usuario;
use App\Models\Cliente;
use App\Http\Requests\StoreUsuarioRequest;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;

class AuthController extends Controller
{
    // 1. Login del Sistema
    // 1. Login del Sistema con Token de Seguridad
    public function login(Request $request)
    {
        // 1. Validamos los campos
        $fields = $request->validate([
            'email' => 'required|string|email',
            'password' => 'required|string'
        ]);

        // 2. Buscamos el usuario
        $usuario = Usuario::where('email', $fields['email'])->first();

        // 3. Verificamos credenciales
        if (!$usuario || !Hash::check($fields['password'], $usuario->password)) {
            return response()->json([
                'status' => false,
                'message' => 'Credenciales incorrectas.'
            ], 401);
        }

        // 4. Generamos el token de autenticación (Sanctum)
        // El nombre 'auth_token' es solo un identificador para el token
        $token = $usuario->createToken('auth_token')->plainTextToken;

        // 5. Retornamos respuesta con usuario y token
        return response()->json([
            'status' => true,
            'message' => '¡Ingreso exitoso al sistema!',
            'token' => $token,
            'user' => $usuario
        ], 201);
    }

    // 2. Registro Público (Nuevos clientes / usuarios base)
    public function register(Request $request)
    {
        $fields = $request->validate([
            'full_name' => 'required|string|max:255',
            'email'     => 'required|string|email:rfc,dns|max:255',
            'password' => 'required|string|min:8|confirmed'
        ]);

        $existeUsuario = Usuario::where('email', $fields['email'])->first();
        if ($existeUsuario) {
            return response()->json(['status' => false, 'message' => 'El correo ya existe.'], 422);
        }

        // 1. Creamos el Usuario
        $usuario = Usuario::create([
            'full_name' => $fields['full_name'],
            'email' => $fields['email'],
            'password' => Hash::make($fields['password']),
            'role_id' => 3 // Rol Cliente
        ]);

        // 2. Creamos el Cliente (AHORA SÍ se ejecutará porque está antes del return)
        Cliente::create([
            'user_id' => $usuario->user_id,
            'telefono' => 'S/N',
            'direccion' => 'S/N',
            'pais_residencia' => 'Bolivia'
        ]);

        // 3. Finalmente, retornamos la respuesta
        return response()->json([
            'status' => true,
            'message' => '¡Usuario y perfil de cliente registrados con éxito!',
            'data' => $usuario
        ], 201);
    }

    // 3. Cierre de Sesión
    public function logout(Request $request)
    {
        if ($request->user()) {
            $request->user()->currentAccessToken()->delete();
        }

        return response()->json([
            'status' => true,
            'message' => 'Sesión cerrada correctamente. ¡Hasta luego!'
        ], 201);
    }

    // --- CRUD ADMINISTRATIVO DE USUARIOS ---

    // Listar todos los usuarios con su rol
    public function index()
    {
        return response()->json([
            'status' => true,
            'data' => Usuario::with('rol')->get()
        ], 201);
    }

    // Crear un usuario desde el panel administrador
    public function store(StoreUsuarioRequest $request)
    {
        $data = $request->validated();
        $data['password'] = Hash::make($data['password']);
        $usuario = Usuario::create($data);

        return response()->json([
            'status' => true,
            'message' => 'Usuario administrativo creado con éxito.',
            'data' => $usuario
        ], 201);
    }

    // Ver un usuario en específico
    public function show($id)
    {
        $usuario = Usuario::with('rol')->find($id);
        if (!$usuario) {
            return response()->json(['status' => false, 'message' => 'Usuario no encontrado.'], 404);
        }
        return response()->json(['status' => true, 'data' => $usuario], 201);
    }

    // Modificar datos de un usuario
    public function update(Request $request, $id)
    {
        $usuario = Usuario::find($id);
        if (!$usuario) {
            return response()->json(['status' => false, 'message' => 'Usuario no encontrado.'], 404);
        }

        $fields = $request->validate([
            'full_name' => 'sometimes|string|max:255',
            'email'     => 'sometimes|string|email|max:255|unique:usuarios,email,' . $id . ',user_id',
            'password'  => 'sometimes|nullable|string|min:8',
            'role_id'   => 'sometimes|nullable|exists:rols,role_id',
        ]);

        $data = $request->all();

        // Limpieza de contraseña
        if (isset($data['password']) && !empty($data['password'])) {
            $data['password'] = Hash::make($data['password']);
        } else {
            unset($data['password']);
        }

    
        if (isset($data['role_id']) && ($data['role_id'] === '' || $data['role_id'] === null)) {
            unset($data['role_id']);
        }

        $usuario->update($data);

        return response()->json([
            'status' => true,
            'message' => 'Usuario actualizado correctamente.',
            'data' => $usuario
        ], 201);
    }

    // Eliminar un usuario
    public function destroy($id)
    {
        $usuario = Usuario::find($id);
        if (!$usuario) {
            return response()->json(['status' => false, 'message' => 'Usuario no encontrado.'], 404);
        }
        $usuario->delete();
        return response()->json([
            'status' => true,
            'message' => 'Usuario eliminado del sistema.'
        ], 201);
    }
}
