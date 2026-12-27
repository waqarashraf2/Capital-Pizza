<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\AiAssistantController;
use App\Http\Controllers\Api\MenuController;
use App\Http\Controllers\Api\CustomizerController;
use App\Http\Controllers\Api\OrderController;
use App\Http\Controllers\Api\InventoryController;

/*
|--------------------------------------------------------------------------
| Capital Piza RESTful API Routes (v1)
|--------------------------------------------------------------------------
*/

Route::prefix('v1')->group(function () {
    // 1. Public Menu & Catalog
    Route::get('/menu', [MenuController::class, 'index']);
    Route::get('/menu/categories', [MenuController::class, 'categories']);
    Route::get('/menu/products/{slug}', [MenuController::class, 'show']);

    // 2. Customizer Matrix Options
    Route::get('/customizer/options', [CustomizerController::class, 'options']);

    // 3. Authentication (Mobile Number / Email / Google)
    Route::prefix('auth')->group(function () {
        Route::post('/register', [AuthController::class, 'register']);
        Route::post('/login', [AuthController::class, 'login']);
        Route::post('/google', [AuthController::class, 'googleLogin']);

        Route::middleware('auth:sanctum')->group(function () {
            Route::get('/me', [AuthController::class, 'me']);
            Route::post('/logout', [AuthController::class, 'logout']);
        });
    });

    // 4. Customer Orders & Private Tracking
    Route::post('/orders/create', [OrderController::class, 'store']);
    Route::get('/orders/track/{id}', [OrderController::class, 'track']);
    Route::middleware('auth:sanctum')->get('/my-orders', [OrderController::class, 'myOrders']);

    // 5. AI Ordering Assistant & Smart Recommendations
    Route::post('/ai/chat', [AiAssistantController::class, 'chat']);

    // 6. Admin & POS Protected Endpoints (Sanctum Bearer Token + Admin Role)
    Route::middleware('auth:sanctum')->prefix('admin')->group(function () {
        Route::get('/orders/live-kds', [OrderController::class, 'kdsOrders']);
        Route::patch('/orders/{id}/status', [OrderController::class, 'updateStatus']);
        Route::get('/inventory', [InventoryController::class, 'index']);
        Route::patch('/inventory/toggle', [InventoryController::class, 'toggleStock']);
        Route::patch('/inventory/{id}/stock', [InventoryController::class, 'adjustStock']);
    });
});
