<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Relations\Pivot;

class PoleraProveedor extends Pivot
{
    protected $table = 'polera_proveedor';
    
    protected $fillable = [
        'polera_id', 
        'proveedor_id', 
        'purchase_price'
    ];

    public $incrementing = true;
}