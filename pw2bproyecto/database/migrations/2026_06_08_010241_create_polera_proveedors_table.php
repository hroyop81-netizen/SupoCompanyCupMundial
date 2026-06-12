<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('polera_proveedor', function (Blueprint $table) {
            $table->id();
            $table->foreignId('polera_id')->constrained('poleras', 'polera_id')->onDelete('cascade');
            $table->foreignId('proveedor_id')->constrained('proveedores', 'proveedor_id')->onDelete('cascade');
            $table->decimal('purchase_price', 10, 2); 
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('polera_proveedor');
    }
};