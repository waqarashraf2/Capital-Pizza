<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Product extends Model
{
    use HasFactory;

    protected $fillable = [
        'category_id',
        'name',
        'slug',
        'description',
        'base_price',
        'image_url',
        'calories',
        'is_popular',
        'is_chef_special',
        'is_customizable',
        'dietary',
        'in_stock',
        'prep_time_minutes',
    ];

    protected $casts = [
        'base_price' => 'float',
        'calories' => 'integer',
        'is_popular' => 'boolean',
        'is_chef_special' => 'boolean',
        'is_customizable' => 'boolean',
        'in_stock' => 'boolean',
        'prep_time_minutes' => 'integer',
    ];

    public function category(): BelongsTo
    {
        return $this->belongsTo(Category::class);
    }

    public function orderItems(): HasMany
    {
        return $this->hasMany(OrderItem::class);
    }
}
