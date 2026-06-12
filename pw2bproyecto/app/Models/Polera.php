<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Polera extends Model
{
    use HasFactory;

    protected $table = 'poleras';
    protected $primaryKey = 'polera_id';

    protected $fillable = [
        'polera_name',
        'numero_polera',
        'polera_type', 
        'price', 
        'stock_actual', 
        'stock_minimo', 
        'imagen', // NUEVO CAMPO HABILITADO
        'category_id', 
        'pais_id'
    ];

    public function categoria(): BelongsTo
    {
        return $this->belongsTo(Categoria::class, 'category_id', 'category_id');
    }

    public function pais(): BelongsTo
    {
        return $this->belongsTo(Pais::class, 'pais_id', 'pais_id');
    }

    public function proveedores(): BelongsToMany
    {
        return $this->belongsToMany(Proveedor::class, 'polera_proveedor', 'polera_id', 'proveedor_id')
                    ->withPivot('id', 'purchase_price')
                    ->withTimestamps();
    }

    public function movimientos(): HasMany
    {
        return $this->hasMany(MovimientoInventario::class, 'polera_id', 'polera_id');
    }
}