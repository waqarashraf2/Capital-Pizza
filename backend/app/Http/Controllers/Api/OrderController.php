<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Order;
use App\Models\OrderItem;
use App\Models\OrderItemCustomization;
use App\Models\Product;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class OrderController extends Controller
{
    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'order_type' => 'required|in:delivery,takeaway',
            'payment_method' => 'required|in:cod,card,wallet',
            'customer.name' => 'required|string',
            'customer.phone' => 'required|string',
            'customer.email' => 'nullable|email',
            'customer.address' => 'required|string',
            'customer.area' => 'nullable|string',
            'items' => 'required|array|min:1',
            'items.*.product_id' => 'required',
            'items.*.quantity' => 'required|integer|min:1',
            'items.*.unit_price' => 'nullable|numeric',
        ]);

        return DB::transaction(function () use ($validated, $request) {
            $subtotal = 0;
            $orderItemsData = [];

            foreach ($validated['items'] as $item) {
                $product = is_numeric($item['product_id'])
                    ? Product::find($item['product_id'])
                    : Product::where('slug', $item['product_id'])->first();

                $unitPrice = $item['unit_price'] ?? ($product ? $product->base_price : 15.99);
                $totalPrice = $unitPrice * $item['quantity'];
                $subtotal += $totalPrice;

                $orderItemsData[] = [
                    'product_id' => $product ? $product->id : 1,
                    'quantity' => $item['quantity'],
                    'unit_price' => $unitPrice,
                    'total_price' => $totalPrice,
                    'customization' => $item['customization'] ?? null,
                ];
            }

            $tax = round($subtotal * 0.0825, 2);
            $deliveryFee = $validated['order_type'] === 'takeaway' ? 0.0 : 2.99;
            $totalAmount = $subtotal + $tax + $deliveryFee;
            $orderNumber = '#CC-' . rand(1000, 9999);

            $authUser = $request->user('sanctum');

            $order = Order::create([
                'user_id' => $authUser?->id,
                'order_number' => $orderNumber,
                'order_type' => $validated['order_type'],
                'status' => 'received',
                'subtotal' => $subtotal,
                'tax' => $tax,
                'delivery_fee' => $deliveryFee,
                'discount' => 0.0,
                'total_amount' => $totalAmount,
                'payment_method' => $validated['payment_method'],
                'is_paid' => $validated['payment_method'] === 'card',
                'customer_name' => $validated['customer']['name'],
                'customer_phone' => $validated['customer']['phone'],
                'customer_email' => $validated['customer']['email'] ?? null,
                'delivery_address' => $validated['customer']['address'],
                'delivery_area' => $validated['customer']['area'] ?? 'Downtown',
                'latitude' => $validated['customer']['latitude'] ?? 31.2584,
                'longitude' => $validated['customer']['longitude'] ?? 72.8837,
                'rider_name' => 'Muhammad Rizwan',
                'rider_phone' => '+92 302-7894561',
            ]);

            foreach ($orderItemsData as $itemData) {
                $orderItem = OrderItem::create([
                    'order_id' => $order->id,
                    'product_id' => $itemData['product_id'],
                    'quantity' => $itemData['quantity'],
                    'unit_price' => $itemData['unit_price'],
                    'total_price' => $itemData['total_price'],
                ]);

                if (!empty($itemData['customization'])) {
                    OrderItemCustomization::create([
                        'order_item_id' => $orderItem->id,
                        'size' => $itemData['customization']['size'] ?? 'medium',
                        'crust' => $itemData['customization']['crust'] ?? 'pan',
                        'sauce' => $itemData['customization']['sauce'] ?? 'classic_marinara',
                        'cheese' => $itemData['customization']['cheese'] ?? 'regular',
                        'toppings_json' => $itemData['customization']['toppings'] ?? [],
                        'special_instructions' => $itemData['customization']['specialInstructions'] ?? null,
                    ]);
                }
            }

            return response()->json([
                'status' => 'success',
                'message' => 'Order created successfully and queued for kitchen oven',
                'data' => $order->load('items.product', 'items.customization'),
            ], 201);
        });
    }

    public function track(string $id): JsonResponse
    {
        $clean = ltrim(trim($id), '#');
        $order = Order::with('items.product', 'items.customization')
            ->where('id', $clean)
            ->orWhere('order_number', $id)
            ->orWhere('order_number', '#' . $clean)
            ->firstOrFail();

        return response()->json([
            'status' => 'success',
            'data' => $order,
        ]);
    }

    public function myOrders(Request $request): JsonResponse
    {
        $user = $request->user();
        $orders = Order::with('items.product', 'items.customization')
            ->where(function ($q) use ($user) {
                $q->where('user_id', $user->id);
                if (!empty($user->phone)) {
                    $tail = substr(preg_replace('/\D/', '', $user->phone), -10);
                    if (strlen($tail) === 10) {
                        $q->orWhere('customer_phone', 'like', '%' . $tail);
                    }
                }
                if (!empty($user->email)) {
                    $q->orWhere('customer_email', $user->email);
                }
            })
            ->orderBy('created_at', 'desc')
            ->get();

        return response()->json([
            'status' => 'success',
            'data' => $orders,
        ]);
    }

    public function kdsOrders(Request $request): JsonResponse
    {
        if (!$request->user()?->isAdmin()) {
            return response()->json(['status' => 'error', 'message' => 'Admin access required.'], 403);
        }

        $orders = Order::with('items.product', 'items.customization')
            ->orderBy('created_at', 'desc')
            ->get();

        return response()->json([
            'status' => 'success',
            'data' => $orders,
        ]);
    }

    public function updateStatus(Request $request, string $id): JsonResponse
    {
        if (!$request->user()?->isAdmin()) {
            return response()->json(['status' => 'error', 'message' => 'Admin access required.'], 403);
        }

        $validated = $request->validate([
            'status' => 'required|in:received,cooking,ready,dispatched,delivered,cancelled',
        ]);

        $order = Order::where('id', $id)->orWhere('order_number', $id)->firstOrFail();
        $order->update(['status' => $validated['status']]);

        return response()->json([
            'status' => 'success',
            'message' => "Order {$order->order_number} status updated to {$validated['status']}",
            'data' => $order,
        ]);
    }
}
