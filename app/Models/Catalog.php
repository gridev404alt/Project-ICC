<?php

namespace App\Models;

use App\Enums\CatalogType;
use App\Enums\OutletCity;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;

class Catalog extends Model
{
    protected $fillable = [
        'name',
        'city',
        'title',
        'subtitle',
        'type',
        'elevation',
        'rating',
    ];

    protected function casts(): array
    {
        return [
            'city' => OutletCity::class,
            'type' => CatalogType::class,
            'rating' => 'float',
        ];
    }

    public function scopeSearch(Builder $query, ?string $term): Builder
    {
        if (blank($term)) {
            return $query;
        }

        return $query->where(function (Builder $q) use ($term) {
            $q->where('name', 'LIKE', "%{$term}%")
                ->orWhere('city', 'LIKE', "%{$term}%")
                ->orWhere('title', 'LIKE', "%{$term}%")
                ->orWhere('subtitle', 'LIKE', "%{$term}%");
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
