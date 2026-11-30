<?php

use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::middleware(['web'])->group(function () {
    Route::get('/', function () {
        return Inertia::render('Pages/Home');
    });
    Route::get('/about', function () {
        return Inertia::render('Pages/About');
    });
    Route::get('/service', function () {
        return Inertia::render('Pages/Service');
    });
    Route::get('/catalog', function () {
        return Inertia::render('Pages/Catalog');
    });
    Route::get('/outlet', function () {
        return Inertia::render('Pages/Outlet');
    });
    Route::get('/blog', function () {
        return Inertia::render('Pages/Blog');
    });
    Route::get('/blog/{slug}', function ($slug) {
        return Inertia::render('Pages/BlogDetail', [
            'slug' => $slug,
        ]);
    });
    Route::get('/contact', function () {
        return Inertia::render('Pages/Contact');
    });
});
