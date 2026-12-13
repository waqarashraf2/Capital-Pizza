<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\CrustType;
use App\Models\Topping;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class CustomizerController extends Controller
{
    public function options(): JsonResponse
    {
        $crusts = CrustType::where('is_active', true)->get();
        $toppings = Topping::where('is_available', true)->get();

        $sizes = [
            ['id' => 'small', 'name' => 'Personal', 'inches' => 9, 'slices' => 4, 'multiplier' => 0.85],
            ['id' => 'medium', 'name' => 'Medium', 'inches' => 12, 'slices' => 6, 'multiplier' => 1.0],
            ['id' => 'large', 'name' => 'Large Feast', 'inches' => 14, 'slices' => 8, 'multiplier' => 1.35],
            ['id' => 'monster', 'name' => 'Monster XL', 'inches' => 16, 'slices' => 12, 'multiplier' => 1.7],
        ];

        $sauces = [
            ['id' => 'classic_marinara', 'name' => 'San Marzano Marinara', 'spice' => 0],
            ['id' => 'white_truffle', 'name' => 'Creamy White Truffle', 'spice' => 0],
            ['id' => 'smoky_bbq', 'name' => 'Smoky Texas Hickory BBQ', 'spice' => 1],
            ['id' => 'spicy_arrabbiata', 'name' => 'Fiery Calabrian Arrabbiata', 'spice' => 3],
        ];

        $cheeses = [
            ['id' => 'light', 'name' => 'Light Mozzarella', 'extra_price' => 0.0, 'calories' => 140],
            ['id' => 'regular', 'name' => 'Regular Blend', 'extra_price' => 0.0, 'calories' => 280],
            ['id' => 'extra', 'name' => 'Extra Cheese (+30%)', 'extra_price' => 1.99, 'calories' => 390],
            ['id' => 'double_burst', 'name' => 'Molten 4-Cheese Burst', 'extra_price' => 3.49, 'calories' => 520],
        ];

        return response()->json([
            'status' => 'success',
            'data' => [
                'sizes' => $sizes,
                'crusts' => $crusts,
                'sauces' => $sauces,
                'cheeses' => $cheeses,
                'toppings' => $toppings,
            ],
        ]);
    }
}
