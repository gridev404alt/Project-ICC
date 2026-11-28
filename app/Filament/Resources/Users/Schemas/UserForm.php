<?php

namespace App\Filament\Resources\Users\Schemas;

use Filament\Forms\Components\FileUpload;
use Filament\Forms\Components\TextInput;
use Filament\Forms\Components\Textarea;
use Filament\Schemas\Components\Section;
use Filament\Schemas\Schema;

class UserForm
{
    public static function configure(Schema $schema): Schema
    {
        return $schema
            ->components([
                Section::make('Manage Data user')
                    ->description('Manajemen data user (tambah, edit & hapus)')
                    ->schema([
                        TextInput::make('name')
                            ->placeholder('Contoh: John Doe')
                            ->required(),
                        TextInput::make('email')
                            ->label('Email Address')
                            ->email()
                            ->placeholder('Contoh: john.doe@example.com')
                            ->required(),
                        TextInput::make('phone')
                            ->placeholder('Contoh: 081234567890')
                            ->tel(),
                        FileUpload::make('image')
                            ->image(),
                        TextInput::make('role')
                            ->required()
                            ->default('blogger')
                            ->readOnly(),
                        TextInput::make('password')
                            ->password()
                            ->default('password')
                            ->required(fn (string $context): bool => $context === 'create')
                            ->dehydrateStateUsing(fn ($state) => bcrypt($state))
                            ->dehydrated(fn ($state) => filled($state))
                            ->maxLength(255),
                        Textarea::make('address')
                            ->placeholder('Contoh: Jl. Merdeka No. 123')
                            ->columnSpanFull(),
                    ])->columns(2)->columnSpanFull()
            ]);
    }
}
