<?php

namespace App\Enums;

use Filament\Support\Contracts\HasLabel;
use Illuminate\Contracts\Support\Htmlable;

enum CatalogType: string implements HasLabel
{
    case Honey = 'honey';
    case FullWash = 'full-wash';
    case Natural = 'natural';

    public function getLabel(): string|Htmlable|null
    {
        return match ($this) {
            self::Honey => 'Honey',
            self::FullWash => 'Full-Wash',
            self::Natural => 'Natural',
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
