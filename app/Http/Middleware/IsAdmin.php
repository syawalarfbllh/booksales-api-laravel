<?php

namespace App\Http\Middleware;

use Closure;
use Tymon\JWTAuth\Facades\JWTAuth;

class IsAdmin
{
    public function handle($request, Closure $next)
    {
        $user = JWTAuth::parseToken()->authenticate();

        if ($user->role->nama_role !== 'Admin Super') {
            return response()->json(['message' => 'Access denied: Admin only'], 403);
        }

        return $next($request);
    }
}
