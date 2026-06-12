<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Rol extends Model
{
    use HasFactory;

    protected $table = 'rols';
    protected $primaryKey = 'role_id';
    
    protected $fillable = [
        'role_name', 
        'role_description'
    ];

    public function usuarios(): HasMany
    {
        return $this->hasMany(Usuario::class, 'role_id', 'role_id');
    }
}