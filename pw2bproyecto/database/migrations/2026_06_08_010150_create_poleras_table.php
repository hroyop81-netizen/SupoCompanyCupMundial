<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('poleras', function (Blueprint $table) {
            $table->id('polera_id');
            $table->string('polera_name', 150)->unique();
            $table->integer('numero_polera')->nullable();
            $table->string('polera_type', 50)->nullable();
            $table->decimal('price', 10, 2);
            $table->integer('stock_actual')->default(0);
            $table->integer('stock_minimo')->default(0);
            $table->string('imagen', 255)->nullable()->default('default-polera.png'); // NUEVO CAMPO PARA LA FOTO
            
            // Relaciones normalizadas en 3FN
            $table->foreignId('category_id')->constrained('categorias', 'category_id')->onDelete('restrict');
            $table->foreignId('pais_id')->constrained('paises', 'pais_id')->onDelete('restrict');
            
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('poleras');
    }
};