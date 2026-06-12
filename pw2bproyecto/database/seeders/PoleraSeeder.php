<?php

namespace Database\Seeders;

use App\Models\Polera;
use App\Models\Pais;
use App\Models\Categoria;
use Illuminate\Database\Seeder;

class PoleraSeeder extends Seeder
{
    public function run(): void
    {
        // 1. Obtener los IDs de las categorías de los mundiales
        $m2010 = Categoria::where('category_name', 'Mundial 2010')->first()->category_id;
        $m2014 = Categoria::where('category_name', 'Mundial 2014')->first()->category_id;
        $m2018 = Categoria::where('category_name', 'Mundial 2018')->first()->category_id;
        $m2022 = Categoria::where('category_name', 'Mundial 2022')->first()->category_id;
        $m2026 = Categoria::where('category_name', 'Mundial 2026')->first()->category_id;

        // 2. Definición del catálogo histórico con un jugador destacado por país
        $catalogo = [
            // --- MUNDIAL 2010 ---
            ['pais' => 'España', 'jugador' => 'Iniesta', 'dorsal' => 6, 'cat' => $m2010, 'precio' => 300],
            ['pais' => 'Sudáfrica', 'jugador' => 'Tshabalala', 'dorsal' => 8, 'cat' => $m2010, 'precio' => 300],
            ['pais' => 'Paraguay', 'jugador' => 'Santa Cruz', 'dorsal' => 9, 'cat' => $m2010, 'precio' => 300],
            ['pais' => 'Eslovaquia', 'jugador' => 'Hamšík', 'dorsal' => 17, 'cat' => $m2010, 'precio' => 300],
            ['pais' => 'Eslovenia', 'jugador' => 'Handanovič', 'dorsal' => 1, 'cat' => $m2010, 'precio' => 300],
            ['pais' => 'Corea del Norte', 'jugador' => 'Jong Tae-se', 'dorsal' => 9, 'cat' => $m2010, 'precio' => 300],
            ['pais' => 'Honduras', 'jugador' => 'Pavón', 'dorsal' => 9, 'cat' => $m2010, 'precio' => 300],
            ['pais' => 'Grecia', 'jugador' => 'Karagounis', 'dorsal' => 10, 'cat' => $m2010, 'precio' => 300],
            ['pais' => 'Nueva Zelanda', 'jugador' => 'Nelsen', 'dorsal' => 6, 'cat' => $m2010, 'precio' => 300],

            // --- MUNDIAL 2014 ---
            ['pais' => 'Alemania', 'jugador' => 'Klose', 'dorsal' => 11, 'cat' => $m2014, 'precio' => 380],
            ['pais' => 'Argelia', 'jugador' => 'Slimani', 'dorsal' => 13, 'cat' => $m2014, 'precio' => 290],
            ['pais' => 'Chile', 'jugador' => 'Alexis Sánchez', 'dorsal' => 7, 'cat' => $m2014, 'precio' => 340],
            ['pais' => 'Bosnia y Herzegovina', 'jugador' => 'Džeko', 'dorsal' => 11, 'cat' => $m2014, 'precio' => 310],
            ['pais' => 'Rusia', 'jugador' => 'Akinfeev', 'dorsal' => 1, 'cat' => $m2014, 'precio' => 295],
            ['pais' => 'Costa de Marfil', 'jugador' => 'Drogba', 'dorsal' => 11, 'cat' => $m2014, 'precio' => 360],
            ['pais' => 'Ghana', 'jugador' => 'Gyan', 'dorsal' => 3, 'cat' => $m2014, 'precio' => 300],
            ['pais' => 'Italia', 'jugador' => 'Pirlo', 'dorsal' => 21, 'cat' => $m2014, 'precio' => 370],

            // --- MUNDIAL 2018 ---
            ['pais' => 'Francia', 'jugador' => 'Mbappé', 'dorsal' => 10, 'cat' => $m2018, 'precio' => 420],
            ['pais' => 'Brasil', 'jugador' => 'Neymar Jr', 'dorsal' => 10, 'cat' => $m2018, 'precio' => 410],
            ['pais' => 'Colombia', 'jugador' => 'James Rodríguez', 'dorsal' => 10, 'cat' => $m2018, 'precio' => 350],
            ['pais' => 'Perú', 'jugador' => 'Guerrero', 'dorsal' => 9, 'cat' => $m2018, 'precio' => 330],
            ['pais' => 'Panamá', 'jugador' => 'Blas Pérez', 'dorsal' => 7, 'cat' => $m2018, 'precio' => 290],
            ['pais' => 'Islandia', 'jugador' => 'Sigurðsson', 'dorsal' => 10, 'cat' => $m2018, 'precio' => 310],
            ['pais' => 'Polonia', 'jugador' => 'Lewandowski', 'dorsal' => 9, 'cat' => $m2018, 'precio' => 360],
            ['pais' => 'Suecia', 'jugador' => 'Granqvist', 'dorsal' => 4, 'cat' => $m2018, 'precio' => 300],
            ['pais' => 'Nigeria', 'jugador' => 'Obi Mikel', 'dorsal' => 10, 'cat' => $m2018, 'precio' => 320],

            // --- MUNDIAL 2022 ---
            ['pais' => 'Argentina', 'jugador' => 'Messi (Campeón)', 'dorsal' => 10, 'cat' => $m2022, 'precio' => 460],
            ['pais' => 'Croacia', 'jugador' => 'Modrić', 'dorsal' => 10, 'cat' => $m2022, 'precio' => 390],
            ['pais' => 'Portugal', 'jugador' => 'Cristiano Ronaldo', 'dorsal' => 7, 'cat' => $m2022, 'precio' => 450],
            ['pais' => 'Uruguay', 'jugador' => 'Suárez', 'dorsal' => 9, 'cat' => $m2022, 'precio' => 350],
            ['pais' => 'Ecuador', 'jugador' => 'Enner Valencia', 'dorsal' => 13, 'cat' => $m2022, 'precio' => 320],
            ['pais' => 'Catar', 'jugador' => 'Almoez Ali', 'dorsal' => 19, 'cat' => $m2022, 'precio' => 280],
            ['pais' => 'Gales', 'jugador' => 'Bale', 'dorsal' => 11, 'cat' => $m2022, 'precio' => 340],
            ['pais' => 'Irán', 'jugador' => 'Taremi', 'dorsal' => 9, 'cat' => $m2022, 'precio' => 290],
            ['pais' => 'Costa Rica', 'jugador' => 'Keylor Navas', 'dorsal' => 1, 'cat' => $m2022, 'precio' => 330],
            ['pais' => 'Dinamarca', 'jugador' => 'Eriksen', 'dorsal' => 10, 'cat' => $m2022, 'precio' => 330],

            // --- MUNDIAL 2026 ---
            ['pais' => 'Estados Unidos', 'jugador' => 'Pulisic', 'dorsal' => 10, 'cat' => $m2026, 'precio' => 360],
            ['pais' => 'México', 'jugador' => 'Santi Giménez', 'dorsal' => 11, 'cat' => $m2026, 'precio' => 350],
            ['pais' => 'Canadá', 'jugador' => 'Davies', 'dorsal' => 19, 'cat' => $m2026, 'precio' => 350],
            ['pais' => 'Inglaterra', 'jugador' => 'Bellingham', 'dorsal' => 10, 'cat' => $m2026, 'precio' => 420],
            ['pais' => 'Bélgica', 'jugador' => 'De Bruyne', 'dorsal' => 7, 'cat' => $m2026, 'precio' => 400],
            ['pais' => 'Países Bajos', 'jugador' => 'Simons', 'dorsal' => 7, 'cat' => $m2026, 'precio' => 380],
            ['pais' => 'Suiza', 'jugador' => 'Xhaka', 'dorsal' => 10, 'cat' => $m2026, 'precio' => 330],
            ['pais' => 'Japón', 'jugador' => 'Kubo', 'dorsal' => 20, 'cat' => $m2026, 'precio' => 340],
            ['pais' => 'Corea del Sur', 'jugador' => 'Son', 'dorsal' => 7, 'cat' => $m2026, 'precio' => 370],
            ['pais' => 'Marruecos', 'jugador' => 'Hakimi', 'dorsal' => 2, 'cat' => $m2026, 'precio' => 360],
            ['pais' => 'Senegal', 'jugador' => 'Mané', 'dorsal' => 10, 'cat' => $m2026, 'precio' => 360],
            ['pais' => 'Túnez', 'jugador' => 'Laïdouni', 'dorsal' => 14, 'cat' => $m2026, 'precio' => 300],
            ['pais' => 'Egipto', 'jugador' => 'Salah', 'dorsal' => 10, 'cat' => $m2026, 'precio' => 410],
            ['pais' => 'Australia', 'jugador' => 'Souttar', 'dorsal' => 19, 'cat' => $m2026, 'precio' => 310],
            ['pais' => 'Austria', 'jugador' => 'Sabitzer', 'dorsal' => 9, 'cat' => $m2026, 'precio' => 340],
            ['pais' => 'Cabo Verde', 'jugador' => 'Bebé', 'dorsal' => 21, 'cat' => $m2026, 'precio' => 290],
            ['pais' => 'Curazao', 'jugador' => 'Bacuna', 'dorsal' => 7, 'cat' => $m2026, 'precio' => 280],
            ['pais' => 'Escocia', 'jugador' => 'McTominay', 'dorsal' => 4, 'cat' => $m2026, 'precio' => 330],
            ['pais' => 'Haití', 'jugador' => 'Nazón', 'dorsal' => 9, 'cat' => $m2026, 'precio' => 285],
            ['pais' => 'Irak', 'jugador' => 'Ali Jasim', 'dorsal' => 17, 'cat' => $m2026, 'precio' => 295],
            ['pais' => 'Jordania', 'jugador' => 'Al-Tamari', 'dorsal' => 10, 'cat' => $m2026, 'precio' => 300],
            ['pais' => 'Noruega', 'jugador' => 'Haaland', 'dorsal' => 9, 'cat' => $m2026, 'precio' => 430],
            ['pais' => 'República Checa', 'jugador' => 'Souček', 'dorsal' => 22, 'cat' => $m2026, 'precio' => 335],
            ['pais' => 'República Democrática del Congo', 'jugador' => 'Wissa', 'dorsal' => 20, 'cat' => $m2026, 'precio' => 310],
            ['pais' => 'San Vicente y las Granadinas', 'jugador' => 'Stewart', 'dorsal' => 9, 'cat' => $m2026, 'precio' => 270],
            ['pais' => 'Serbia', 'jugador' => 'Mitrović', 'dorsal' => 9, 'cat' => $m2026, 'precio' => 340],
            ['pais' => 'Turquía', 'jugador' => 'Güler', 'dorsal' => 8, 'cat' => $m2026, 'precio' => 360],
            ['pais' => 'Uzbekistán', 'jugador' => 'Shomurodov', 'dorsal' => 14, 'cat' => $m2026, 'precio' => 300],
        ];

        // 3. Insertar las poleras mapeando correctamente las Llaves Foráneas (FK)
        foreach ($catalogo as $item) {
            $paisModel = Pais::where('pais_name', $item['pais'])->first();

            if ($paisModel) {
                Polera::create([
                    'polera_name' => 'Polera ' . $paisModel->pais_name . ' - ' . $item['jugador'],
                    'numero_polera' => $item['dorsal'],
                    'price' => 300,
                    'stock_actual' => rand(1, 60), // Stock inicial aleatorio coherente
                    'stock_minimo' => 5,
                    'category_id' => $item['cat'],
                    'pais_id' => $paisModel->pais_id
                ]);
            }
        }
    }
}