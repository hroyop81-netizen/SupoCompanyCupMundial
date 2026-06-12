<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Pais extends Model
{
    use HasFactory;

    protected $table = 'paises';
    protected $primaryKey = 'pais_id';

    protected $fillable = [
        'pais_name', 
        'codigo_iso'
    ];

    public function poleras(): HasMany
    {
        return $this->hasMany(Polera::class, 'pais_id', 'pais_id');
    }
}