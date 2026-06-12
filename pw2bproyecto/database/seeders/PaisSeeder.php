<?php

namespace Database\Seeders;

use App\Models\Pais;
use Illuminate\Database\Seeder;

class PaisSeeder extends Seeder
{
    public function run(): void
    {
        $paises = [
            ['pais_name' => 'Alemania', 'codigo_iso' => 'DEU'],
            ['pais_name' => 'Arabia Saudita', 'codigo_iso' => 'SAU'],
            ['pais_name' => 'Argelia', 'codigo_iso' => 'DZA'],
            ['pais_name' => 'Argentina', 'codigo_iso' => 'ARG'],
            ['pais_name' => 'Australia', 'codigo_iso' => 'AUS'],
            ['pais_name' => 'Austria', 'codigo_iso' => 'AUT'],
            ['pais_name' => 'Bélgica', 'codigo_iso' => 'BEL'],
            ['pais_name' => 'Bolivia', 'codigo_iso' => 'BOL'],
            ['pais_name' => 'Bosnia y Herzegovina', 'codigo_iso' => 'BIH'],
            ['pais_name' => 'Brasil', 'codigo_iso' => 'BRA'],
            ['pais_name' => 'Cabo Verde', 'codigo_iso' => 'CPV'],
            ['pais_name' => 'Camerún', 'codigo_iso' => 'CMR'],
            ['pais_name' => 'Canadá', 'codigo_iso' => 'CAN'],
            ['pais_name' => 'Catar', 'codigo_iso' => 'QAT'],
            ['pais_name' => 'Chile', 'codigo_iso' => 'CHL'],
            ['pais_name' => 'Colombia', 'codigo_iso' => 'COL'],
            ['pais_name' => 'Corea del Norte', 'codigo_iso' => 'PRK'],
            ['pais_name' => 'Corea del Sur', 'codigo_iso' => 'KOR'],
            ['pais_name' => 'Costa de Marfil', 'codigo_iso' => 'CIV'],
            ['pais_name' => 'Costa Rica', 'codigo_iso' => 'CRI'],
            ['pais_name' => 'Croacia', 'codigo_iso' => 'HRV'],
            ['pais_name' => 'Curazao', 'codigo_iso' => 'CUW'],
            ['pais_name' => 'Dinamarca', 'codigo_iso' => 'DNK'],
            ['pais_name' => 'Ecuador', 'codigo_iso' => 'ECU'],
            ['pais_name' => 'Egipto', 'codigo_iso' => 'EGY'],
            ['pais_name' => 'Escocia', 'codigo_iso' => 'SCO'],
            ['pais_name' => 'Eslovaquia', 'codigo_iso' => 'SVK'],
            ['pais_name' => 'Eslovenia', 'codigo_iso' => 'SVN'],
            ['pais_name' => 'España', 'codigo_iso' => 'ESP'],
            ['pais_name' => 'Estados Unidos', 'codigo_iso' => 'USA'],
            ['pais_name' => 'Francia', 'codigo_iso' => 'FRA'],
            ['pais_name' => 'Gales', 'codigo_iso' => 'WAL'],
            ['pais_name' => 'Ghana', 'codigo_iso' => 'GHA'],
            ['pais_name' => 'Grecia', 'codigo_iso' => 'GRC'],
            ['pais_name' => 'Haití', 'codigo_iso' => 'HTI'],
            ['pais_name' => 'Honduras', 'codigo_iso' => 'HND'],
            ['pais_name' => 'Inglaterra', 'codigo_iso' => 'ENG'],
            ['pais_name' => 'Irak', 'codigo_iso' => 'IRQ'],
            ['pais_name' => 'Irán', 'codigo_iso' => 'IRN'],
            ['pais_name' => 'Islandia', 'codigo_iso' => 'ISL'],
            ['pais_name' => 'Italia', 'codigo_iso' => 'ITA'],
            ['pais_name' => 'Japón', 'codigo_iso' => 'JPN'],
            ['pais_name' => 'Jordania', 'codigo_iso' => 'JOR'],
            ['pais_name' => 'Marruecos', 'codigo_iso' => 'MAR'],
            ['pais_name' => 'México', 'codigo_iso' => 'MEX'],
            ['pais_name' => 'Nigeria', 'codigo_iso' => 'NGA'],
            ['pais_name' => 'Noruega', 'codigo_iso' => 'NOR'],
            ['pais_name' => 'Nueva Zelanda', 'codigo_iso' => 'NZL'],
            ['pais_name' => 'Países Bajos', 'codigo_iso' => 'NLD'],
            ['pais_name' => 'Panamá', 'codigo_iso' => 'PAN'],
            ['pais_name' => 'Paraguay', 'codigo_iso' => 'PRY'],
            ['pais_name' => 'Perú', 'codigo_iso' => 'PER'],
            ['pais_name' => 'Polonia', 'codigo_iso' => 'POL'],
            ['pais_name' => 'Portugal', 'codigo_iso' => 'PRT'],
            ['pais_name' => 'República Checa', 'codigo_iso' => 'CZE'],
            ['pais_name' => 'República Democrática del Congo', 'codigo_iso' => 'COD'],
            ['pais_name' => 'Rusia', 'codigo_iso' => 'RUS'],
            ['pais_name' => 'San Vicente y las Granadinas', 'codigo_iso' => 'VCT'],
            ['pais_name' => 'Senegal', 'codigo_iso' => 'SEN'],
            ['pais_name' => 'Serbia', 'codigo_iso' => 'SRB'],
            ['pais_name' => 'Sudáfrica', 'codigo_iso' => 'ZAF'],
            ['pais_name' => 'Suecia', 'codigo_iso' => 'SWE'],
            ['pais_name' => 'Suiza', 'codigo_iso' => 'CHE'],
            ['pais_name' => 'Túnez', 'codigo_iso' => 'TUN'],
            ['pais_name' => 'Turquía', 'codigo_iso' => 'TUR'],
            ['pais_name' => 'Uruguay', 'codigo_iso' => 'URY'],
            ['pais_name' => 'Uzbekistán', 'codigo_iso' => 'UZB']
        ];

        foreach ($paises as $pais) {
            Pais::create($pais);
        }
    }
}