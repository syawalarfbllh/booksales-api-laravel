<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;

class IsCustomer
{
    public function handle(Request $request, Closure $next)
    {
        if (auth()->user()->role !== 'customer') {
            return response()->json(['message' => 'Akses ditolak, hanya customer.'], 403);
        }

        return $next($request);
    }
}
