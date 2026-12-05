<?php

namespace App\Enums;

use Filament\Support\Contracts\HasLabel;
use Illuminate\Contracts\Support\Htmlable;

enum CoffeeShop: string implements HasLabel
{
    case SukabumiCoffeeCenter = 'sukabumi-coffee-center';
    case BogorCoffeeCenter = 'bogor-coffee-center';
    case Oregon = 'oregon';
    case Commonhouse = 'commonhouse';
    case Naera = 'naera';

    public function getLabel(): string|Htmlable|null
    {
        return match ($this) {
            self::SukabumiCoffeeCenter => 'Sukabumi Coffee Center',
            self::BogorCoffeeCenter => 'Bogor Coffee Center',
            self::Oregon => 'Oregon',
            self::Commonhouse => 'Commonhouse',
            self::Naera => 'Naera',
        };
    }

    /**
     * Daftar pasangan value => label untuk kebutuhan filter frontend.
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
