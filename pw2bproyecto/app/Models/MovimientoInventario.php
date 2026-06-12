<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class MovimientoInventario extends Model
{
    use HasFactory;

    protected $table = 'movimientos_inventario';
    protected $primaryKey = 'movement_id';

    protected $fillable = [
        'polera_id',
        'cliente_id', 
        'quantity',
        'sale_price',
        'purchase_price', // Asegúrate de incluir todos los campos que guardas
        'user_id',
    ];

    public function usuario(): BelongsTo
    {
        return $this->belongsTo(Usuario::class, 'user_id', 'user_id');
    }

    public function polera(): BelongsTo
    {
        return $this->belongsTo(Polera::class, 'polera_id', 'polera_id');
    }
}