<?php

namespace App\Models;

use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Laravel\Sanctum\HasApiTokens;
use App\Models\Rol;

class Usuario extends Authenticatable
{
    use HasApiTokens, HasFactory;

    protected $table = 'usuarios';
    protected $primaryKey = 'user_id';

    protected $fillable = [
        'full_name',
        'email',
        'password',
        'role_id',
    ];

    protected $casts = [
        'email_verified_at' => 'datetime',
    ];
    public function rol()
    {
        // Asegúrate de que Rol::class apunte a tu modelo de Roles
        return $this->belongsTo(Rol::class, 'role_id', 'role_id');
    }
    public function cliente() {
    return $this->hasOne(Cliente::class, 'user_id', 'user_id');
}
}
