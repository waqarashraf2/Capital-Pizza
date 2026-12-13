<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Inventory;
use App\Models\Product;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class InventoryController extends Controller
{
    public function index(): JsonResponse
    {
        $ingredients = Inventory::all();
        $products = Product::all();

        return response()->json([
            'status' => 'success',
            'data' => [
                'ingredients' => $ingredients,
                'products' => $products,
            ],
        ]);
    }

    public function toggleStock(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'item_type' => 'required|in:product,ingredient',
            'item_id' => 'required',
        ]);

        if ($validated['item_type'] === 'product') {
            $product = is_numeric($validated['item_id'])
                ? Product::findOrFail($validated['item_id'])
                : Product::where('slug', $validated['item_id'])->firstOrFail();

            $product->update(['in_stock' => !$product->in_stock]);

            return response()->json([
                'status' => 'success',
                'message' => "Product '{$product->name}' stock status toggled to " . ($product->in_stock ? 'available' : 'out of stock'),
                'data' => $product,
            ]);
        } else {
            $ingredient = Inventory::findOrFail($validated['item_id']);
            $ingredient->update(['is_available' => !$ingredient->is_available]);

            return response()->json([
                'status' => 'success',
                'message' => "Ingredient '{$ingredient->ingredient_name}' availability toggled",
                'data' => $ingredient,
            ]);
        }
    }

    public function adjustStock(Request $request, string $id): JsonResponse
    {
        $validated = $request->validate([
            'delta' => 'required|numeric',
        ]);

        $ingredient = Inventory::findOrFail($id);
        $newStock = max(0, $ingredient->current_stock + $validated['delta']);
        $ingredient->update([
            'current_stock' => $newStock,
            'is_available' => $newStock > 0,
        ]);

        return response()->json([
            'status' => 'success',
            'message' => "Stock updated to {$newStock} {$ingredient->unit}",
            'data' => $ingredient,
        ]);
    }
}
