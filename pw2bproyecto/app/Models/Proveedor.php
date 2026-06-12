<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;

class Proveedor extends Model
{
    use HasFactory;

    protected $table = 'proveedores';
    protected $primaryKey = 'proveedor_id';

    protected $fillable = [
        'nit', 
        'full_name', 
        'reason_social'
    ];

    public function poleras(): BelongsToMany
    {
        return $this->belongsToMany(Polera::class, 'polera_proveedor', 'proveedor_id', 'polera_id')
                    ->withPivot('id', 'purchase_price')
                    ->withTimestamps();
    }
}