<?php
use App\Http\Controllers\LeadController;

Route::get('/lead-form', function () {
    return view('lead-form');
});

Route::post('/lead-submit', [LeadController::class, 'store'])
    ->name('lead.submit');


