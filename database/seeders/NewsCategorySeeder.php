<?php

namespace Database\Seeders;

use App\Models\NewsCategory;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class NewsCategorySeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $newsCategoryData =  [
            [
                'name' => 'Pasar',
                'selected_filter' => 'market',
            ],
            [
                'name' => 'Petani',
                'selected_filter' => 'agriculture',
            ],
        ];

        foreach ($newsCategoryData as $data) {
            NewsCategory::create($data);
        }
    } 
}
