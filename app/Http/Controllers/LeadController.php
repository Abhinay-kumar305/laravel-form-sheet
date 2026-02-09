<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Lead;
use Illuminate\Support\Facades\Http;

class LeadController extends Controller
{
    public function store(Request $request)
    {
        $validated = $request->validate([
            'first_name' => 'required',
            'last_name'  => 'required',
            'email'      => 'required|email',
            'phone'      => 'required',
            'investment_capacity' => 'required',
            'start_plan' => 'required',
        ]);

        // 1️⃣ Save to Database
        Lead::create($validated);

        // 2️⃣ Send to Google Sheets
        Http::post(env('GOOGLE_SHEET_WEBHOOK'), $validated);

        return redirect()->back()->with('success', 'Form submitted successfully!');
    }
}
