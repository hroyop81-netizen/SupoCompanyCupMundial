<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

class RoleController extends Controller
{
    public function index()
    {
        $roles = \App\Models\Rol::all(); // Asegúrate de importar el modelo Rol
        return response()->json($roles);
    }
}
