<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Outlet extends Model
{
    protected $fillable = [
        'name',
        'city',
        'address',
        'phone',
        'opening_time',
        'closing_time',
        'link',
    ];

    // Format jam
    public function getDateOpenCloseAttribute($value)
    {
        return $this->opening_time . ' - ' . $this->closing_time;
    }

    // Format hari
    public function getDayAttribute($value)
    {
        $day = date('N', strtotime($this->created_at));

        return $this->day_map[$day] ?? $this->day_map[1];
    }

    private $day_map = [
        1 => 'Senin',
        2 => 'Selasa',
        3 => 'Rabu',
        4 => 'Kamis',
        5 => 'Jumat',
        6 => 'Sabtu',
        7 => 'Minggu',
    ];

    // Scope untuk query
    public function scopeSearch($query, $term)
    {
        return $query->where('name', 'LIKE', "%$term%")
            ->orWhere('city', 'LIKE', "%$term%")
            ->orWhere('address', 'LIKE', "%$term%");
    }

    public function scopeFilterByCity($query, $city)
    {
        if (!$city || $city === 'all') {
            return $query;
        }

        return $query->where('city', $city);
    }
}
