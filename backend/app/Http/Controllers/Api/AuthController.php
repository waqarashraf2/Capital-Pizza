<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Str;

class AuthController extends Controller
{
    public function register(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'name' => 'required|string|max:120',
            'phone' => 'nullable|string|max:20',
            'email' => 'nullable|email|max:150',
            'password' => 'required|string|min:6|max:100',
        ]);

        if (empty($validated['phone']) && empty($validated['email'])) {
            return response()->json([
                'status' => 'error',
                'message' => 'Mobile number ya email mein se kam az kam ek zaroori hai.',
            ], 422);
        }

        $cleanPhone = !empty($validated['phone'])
            ? preg_replace('/\D/', '', $validated['phone'])
            : null;
        $cleanEmail = !empty($validated['email'])
            ? strtolower(trim($validated['email']))
            : null;

        if ($cleanPhone && User::where('phone', $cleanPhone)->exists()) {
            return response()->json([
                'status' => 'error',
                'message' => 'Yeh mobile number pehle se registered hai. Baraye meharbani login karein.',
            ], 422);
        }

        if ($cleanEmail && User::where('email', $cleanEmail)->exists()) {
            return response()->json([
                'status' => 'error',
                'message' => 'Yeh email pehle se registered hai. Baraye meharbani login karein.',
            ], 422);
        }

        $user = User::create([
            'name' => trim($validated['name']),
            'phone' => $cleanPhone,
            'email' => $cleanEmail,
            'role' => 'customer',
            'password' => Hash::make($validated['password']),
        ]);

        $token = $user->createToken('customer-web')->plainTextToken;

        return response()->json([
            'status' => 'success',
            'token' => $token,
            'user' => $user->toPublicArray(),
        ], 201);
    }

    public function login(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'identifier' => 'required|string|max:150',
            'password' => 'required|string|max:100',
        ]);

        $raw = trim($validated['identifier']);
        $isEmail = str_contains($raw, '@');
        $cleanEmail = $isEmail ? strtolower($raw) : null;
        $cleanPhone = !$isEmail ? preg_replace('/\D/', '', $raw) : null;

        // Bootstrap / verify Admin account safely from env (or fallback default)
        $adminEmail = strtolower((string) (config('services.admin.email') ?: 'admin@capitalpizza.pk'));
        $adminPass = (string) (config('services.admin.password') ?: 'password123');

        if ($cleanEmail === $adminEmail && $validated['password'] === $adminPass) {
            $admin = User::firstOrCreate(
                ['email' => $adminEmail],
                [
                    'name' => 'Capital Piza Manager',
                    'role' => 'admin',
                    'password' => Hash::make($adminPass),
                ]
            );
            if ($admin->role !== 'admin') {
                $admin->update(['role' => 'admin']);
            }
            $token = $admin->createToken('admin-portal')->plainTextToken;

            return response()->json([
                'status' => 'success',
                'token' => $token,
                'user' => $admin->toPublicArray(),
            ]);
        }

        $user = $isEmail
            ? User::where('email', $cleanEmail)->first()
            : User::where('phone', $cleanPhone)
                ->orWhere('phone', 'like', '%' . substr((string) $cleanPhone, -10))
                ->first();

        if (!$user || !Hash::check($validated['password'], $user->password)) {
            return response()->json([
                'status' => 'error',
                'message' => 'Mobile number / email ya password ghalat hai.',
            ], 401);
        }

        $token = $user->createToken($user->isAdmin() ? 'admin-portal' : 'customer-web')->plainTextToken;

        return response()->json([
            'status' => 'success',
            'token' => $token,
            'user' => $user->toPublicArray(),
        ]);
    }

    public function googleLogin(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'id_token' => 'required|string',
        ]);

        $clientId = config('services.google.client_id');
        if (empty($clientId)) {
            return response()->json([
                'status' => 'error',
                'message' => 'Google Sign-In abhi configure nahi hai. Mobile number ya email se login karein.',
            ], 503);
        }

        $res = Http::timeout(8)->get('https://oauth2.googleapis.com/tokeninfo', [
            'id_token' => $validated['id_token'],
        ]);

        if (!$res->ok()) {
            return response()->json([
                'status' => 'error',
                'message' => 'Google token verify nahi ho saka.',
            ], 401);
        }

        $payload = $res->json();
        if (($payload['aud'] ?? null) !== $clientId || empty($payload['email'])) {
            return response()->json([
                'status' => 'error',
                'message' => 'Invalid Google client audience.',
            ], 401);
        }

        $email = strtolower($payload['email']);
        $user = User::where('google_id', $payload['sub'] ?? '')
            ->orWhere('email', $email)
            ->first();

        if (!$user) {
            $user = User::create([
                'name' => $payload['name'] ?? explode('@', $email)[0],
                'email' => $email,
                'google_id' => $payload['sub'] ?? null,
                'role' => 'customer',
                'password' => Hash::make(Str::random(32)),
            ]);
        } elseif (empty($user->google_id) && !empty($payload['sub'])) {
            $user->update(['google_id' => $payload['sub']]);
        }

        $token = $user->createToken('google-web')->plainTextToken;

        return response()->json([
            'status' => 'success',
            'token' => $token,
            'user' => $user->toPublicArray(),
        ]);
    }

    public function me(Request $request): JsonResponse
    {
        return response()->json([
            'status' => 'success',
            'user' => $request->user()->toPublicArray(),
        ]);
    }

    public function logout(Request $request): JsonResponse
    {
        $request->user()?->currentAccessToken()?->delete();

        return response()->json([
            'status' => 'success',
            'message' => 'Logged out successfully.',
        ]);
    }
}
