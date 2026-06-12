<?php

namespace App\Models;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Cliente extends Model
{
    use HasFactory; 
    protected $table = 'clientes';
    protected $primaryKey = 'cliente_id';
    protected $fillable = ['user_id', 'telefono', 'direccion', 'pais_residencia'];

    public function usuario()
    {
        return $this->belongsTo(Usuario::class, 'user_id', 'user_id');
    }
}
