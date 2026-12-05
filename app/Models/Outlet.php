<?php

namespace App\Models;

use App\Enums\OutletCity;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;

class Outlet extends Model
{
    private const DAY_MAP = [
        1 => 'Senin',
        2 => 'Selasa',
        3 => 'Rabu',
        4 => 'Kamis',
        5 => 'Jumat',
        6 => 'Sabtu',
        7 => 'Minggu',
    ];

    protected $fillable = [
        'name',
        'city',
        'address',
        'phone',
        'opening_time',
        'closing_time',
        'link',
    ];

    protected function casts(): array
    {
        return [
            'city' => OutletCity::class,
        ];
    }

    public function getDateOpenCloseAttribute(): string
    {
        $open = substr((string) $this->opening_time, 0, 5);
        $close = substr((string) $this->closing_time, 0, 5);

        return trim("{$open} - {$close}", ' -');
    }

    public function getDayAttribute(): string
    {
        $timestamp = $this->created_at ? strtotime((string) $this->created_at) : time();
        $day = (int) date('N', $timestamp);

        return self::DAY_MAP[$day] ?? self::DAY_MAP[1];
    }

    public function scopeSearch(Builder $query, ?string $term): Builder
    {
        if (blank($term)) {
            return $query;
        }

        return $query->where(function (Builder $q) use ($term) {
            $q->where('name', 'LIKE', "%{$term}%")
                ->orWhere('city', 'LIKE', "%{$term}%")
                ->orWhere('address', 'LIKE', "%{$term}%");
        });
    }

    public function scopeFilterByCity(Builder $query, ?string $city): Builder
    {
        if (blank($city) || $city === 'all') {
            return $query;
        }

        return $query->where('city', $city);
    }
}
