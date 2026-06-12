<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('movimientos_inventario', function (Blueprint $table) {
            $table->id('movement_id');
            $table->integer('quantity'); // Positivo = Entrada (Compra), Negativo = Salida (Venta)

            // Campos de precio históricos congelados en la transacción
            $table->decimal('purchase_price', 10, 2)->nullable(); // Precio de costo (Obligatorio en entradas)
            $table->decimal('sale_price', 10, 2)->nullable();     // Precio al público (Obligatorio en salidas)

            // Llaves foráneas (FK) normalizadas en 3FN
            $table->foreignId('user_id')->constrained('usuarios', 'user_id')->onDelete('restrict');
            $table->foreignId('polera_id')->constrained('poleras', 'polera_id')->onDelete('restrict');
            // En la migración de movimientos_inventario:
            $table->foreignId('cliente_id')->constrained('clientes', 'cliente_id');
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('movimientos_inventario');
    }
};
