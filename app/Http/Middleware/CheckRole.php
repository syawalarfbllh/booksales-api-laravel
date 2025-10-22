<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;

class CheckRole
{
    public function handle(Request $request, Closure $next, $role)
    {
        // Pastikan user sudah login
        if (!auth()->check()) {
            return response()->json(['message' => 'Silakan login terlebih dahulu.'], 401);
        }

        // Pastikan role sesuai
        if (auth()->user()->role !== $role) {
            return response()->json(['message' => 'Akses ditolak. Hanya admin yang dapat mengakses.'], 403);
        }

        return $next($request);
    }
}
