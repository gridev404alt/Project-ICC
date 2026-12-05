<?php

namespace App\Enums;

use Filament\Support\Contracts\HasLabel;
use Illuminate\Contracts\Support\Htmlable;

enum OutletCity: string implements HasLabel
{
    // Sumatera
    case BandaAceh = 'banda-aceh';
    case Medan = 'medan';
    case Padang = 'padang';
    case Bukittinggi = 'bukittinggi';
    case Pekanbaru = 'pekanbaru';
    case Palembang = 'palembang';
    case BandarLampung = 'bandar-lampung';

    // Jabodetabek & Jawa Barat
    case Jakarta = 'jakarta';
    case Bogor = 'bogor';
    case Sukabumi = 'sukabumi';
    case Depok = 'depok';
    case Bekasi = 'bekasi';
    case Bandung = 'bandung';
    case Cirebon = 'cirebon';
    case Tasikmalaya = 'tasikmalaya';

    // Jawa Tengah
    case Semarang = 'semarang';
    case Yogyakarta = 'yogyakarta';
    case Surakarta = 'surakarta';
    case Magelang = 'magelang';
    case Salatiga = 'salatiga';
    case Temanggung = 'temanggung';

    // Jawa Timur & Bali
    case Surabaya = 'surabaya';
    case Malang = 'malang';
    case Kediri = 'kediri';
    case Banyuwangi = 'banyuwangi';
    case Bali = 'bali';

    public function getLabel(): string|Htmlable|null
    {
        return match ($this) {
            self::BandaAceh => 'Banda Aceh',
            self::Medan => 'Medan',
            self::Padang => 'Padang',
            self::Bukittinggi => 'Bukittinggi',
            self::Pekanbaru => 'Pekanbaru',
            self::Palembang => 'Palembang',
            self::BandarLampung => 'Bandar Lampung',
            self::Jakarta => 'Jakarta',
            self::Bogor => 'Bogor',
            self::Sukabumi => 'Sukabumi',
            self::Depok => 'Depok',
            self::Bekasi => 'Bekasi',
            self::Bandung => 'Bandung',
            self::Cirebon => 'Cirebon',
            self::Tasikmalaya => 'Tasikmalaya',
            self::Semarang => 'Semarang',
            self::Yogyakarta => 'Yogyakarta',
            self::Surakarta => 'Surakarta',
            self::Magelang => 'Magelang',
            self::Salatiga => 'Salatiga',
            self::Temanggung => 'Temanggung',
            self::Surabaya => 'Surabaya',
            self::Malang => 'Malang',
            self::Kediri => 'Kediri',
            self::Banyuwangi => 'Banyuwangi',
            self::Bali => 'Bali',
        };
    }

    /**
     * Daftar pasangan value => label untuk kebutuhan filter frontend/API.
     *
     * @return array<string, string>
     */
    public static function options(): array
    {
        $options = [];

        foreach (self::cases() as $case) {
            $options[$case->value] = (string) $case->getLabel();
        }

        return $options;
    }
}
