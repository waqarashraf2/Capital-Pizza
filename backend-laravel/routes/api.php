<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\MenuController;
use App\Http\Controllers\Api\CustomizerController;
use App\Http\Controllers\Api\OrderController;
use App\Http\Controllers\Api\InventoryController;

/*
|--------------------------------------------------------------------------
| Crust & Crave RESTful API Routes (v1)
|--------------------------------------------------------------------------
| Decoupled endpoints ready for React Native, Flutter, and Web Client.
*/

Route::prefix('v1')->group(function () {
    // 1. Menu & Catalog
    Route::get('/menu', [MenuController::class, 'index']);
    Route::get('/menu/categories', [MenuController::class, 'categories']);
    Route::get('/menu/products/{slug}', [MenuController::class, 'show']);

    // 2. Customizer Matrix Options
    Route::get('/customizer/options', [CustomizerController::class, 'options']);
    Route::post('/customizer/calculate-price', [CustomizerController::class, 'calculate']);

    // 3. Customer Orders & Telemetry
    Route::post('/orders/create', [OrderController::class, 'store']);
    Route::get('/orders/track/{id}', [OrderController::class, 'track']);

    // 4. Admin & POS Protected Endpoints
    Route::prefix('admin')->group(function () {
        Route::get('/orders/live-kds', [OrderController::class, 'kdsOrders']);
        Route::patch('/orders/{id}/status', [OrderController::class, 'updateStatus']);
        Route::get('/inventory', [InventoryController::class, 'index']);
        Route::patch('/inventory/toggle', [InventoryController::class, 'toggleStock']);
        Route::patch('/inventory/{id}/stock', [InventoryController::class, 'adjustStock']);
    });
});
