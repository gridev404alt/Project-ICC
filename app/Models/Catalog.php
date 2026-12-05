<?php

namespace App\Models;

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

        // Scope untuk query
    public function scopeSearch($query, $term)
    {
        return $query->where('name', 'LIKE', "%$term%")
            ->orWhere('city', 'LIKE', "%$term%")
            ->orWhere('title', 'LIKE', "%$term%")
            ->orWhere('subtitle', 'LIKE', "%$term%");
    }

    public function scopeFilterByCity($query, $city)
    {
        if (!$city || $city === 'all') {
            return $query;
        }

        return $query->where('city', $city);
    }
}
