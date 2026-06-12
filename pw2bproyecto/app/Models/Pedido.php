<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Pedido extends Model
{
    protected $fillable = ['user_id', 'detalle_items', 'estado', 'motivo_rechazo'];
    
    // Esto asegura que el campo sea tratado como array automáticamente
    protected $casts = [
        'detalle_items' => 'array',
    ];
}
