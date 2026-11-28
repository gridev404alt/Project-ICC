<?php

namespace App\Filament\Resources\NewsCategories\Schemas;

use Filament\Forms\Components\Hidden;
use Filament\Forms\Components\TextInput;
use Filament\Schemas\Components\Section;
use Filament\Schemas\Schema;

class NewsCategoryForm
{
    public static function configure(Schema $schema): Schema
    {
        return $schema
            ->components([
                Section::make('Manage News Category')
                    ->description('Manajemen data kategori berita (tambah, edit & hapus)')
                    ->schema([
                        TextInput::make('name')
                            ->label('Name Category')
                            ->placeholder('Example: Web Application')
                            ->required(),
                        TextInput::make('selected_filter')
                            ->label('Sort Filter')
                            ->placeholder('Example: market')
                            ->required()
                            ->unique(ignoreRecord: true),
                    ])->columns(2)->columnSpanFull(),
            ]);
    }
}
