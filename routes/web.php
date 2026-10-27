<?php

use App\Enums\UserRole;
use Illuminate\Support\Facades\Route;

Route::inertia('/sign-up', 'registration', [
    'roles' => array_column(UserRole::cases(), 'value'),
])->name('registration');

Route::inertia('/sign-in', 'login')->name('login');
