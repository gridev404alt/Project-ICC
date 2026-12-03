<?php

namespace App\Filament\Resources\Users\Schemas;

use Filament\Forms\Components\TextInput;
use Filament\Schemas\Components\Section;
use Filament\Schemas\Schema;

class UserForm
{
    public static function configure(Schema $schema): Schema
    {
        return $schema->components([
            Section::make('Manage Data User')
                ->description('Manajemen data user (tambah, edit & hapus)')
                ->schema([
                    TextInput::make('name')
                        ->placeholder('Contoh: John Doe')
                        ->required(),
                    TextInput::make('email')
                        ->label('Email Address')
                        ->email()
                        ->unique(ignoreRecord: true)
                        ->placeholder('Contoh: john.doe@example.com')
                        ->required(),
                    TextInput::make('password')
                        ->password()
                        ->required(
                            fn (string $context): bool => $context === 'create',
                        )
                        ->dehydrateStateUsing(fn ($state) => bcrypt($state))
                        ->dehydrated(fn ($state) => filled($state))
                        ->maxLength(255),
                ])
                ->columns(2)
                ->columnSpanFull(),
        ]);
    }
}
