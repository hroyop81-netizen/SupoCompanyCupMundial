<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Categoria extends Model
{
    use HasFactory;

    protected $table = 'categorias';
    protected $primaryKey = 'category_id';

    protected $fillable = [
        'category_name'
    ];

    public function poleras(): HasMany
    {
        return $this->hasMany(Polera::class, 'category_id', 'category_id');
    }
}