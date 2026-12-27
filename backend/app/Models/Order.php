<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Order extends Model
{
    use HasFactory;

    protected $fillable = [
        'user_id',
        'order_number',
        'order_type',
        'status',
        'subtotal',
        'tax',
        'delivery_fee',
        'discount',
        'coupon_code',
        'total_amount',
        'payment_method',
        'is_paid',
        'customer_name',
        'customer_phone',
        'customer_email',
        'delivery_address',
        'delivery_area',
        'latitude',
        'longitude',
        'special_instructions',
        'rider_name',
        'rider_phone',
    ];

    protected $casts = [
        'subtotal' => 'float',
        'tax' => 'float',
        'delivery_fee' => 'float',
        'discount' => 'float',
        'total_amount' => 'float',
        'is_paid' => 'boolean',
        'latitude' => 'float',
        'longitude' => 'float',
    ];

    public function items(): HasMany
    {
        return $this->hasMany(OrderItem::class);
    }

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    /** Compare two phone numbers by their last 10 digits (handles 03xx / +923xx formats). */
    public static function phoneMatches(?string $a, ?string $b): bool
    {
        $da = substr(preg_replace('/\D/', '', (string) $a), -10);
        $db = substr(preg_replace('/\D/', '', (string) $b), -10);

        return strlen($da) === 10 && $da === $db;
    }
}
