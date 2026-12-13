<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Topping extends Model
{
    use HasFactory;

    protected $fillable = [
        'name',
        'topping_key',
        'category',
        'price_per_portion',
        'calories',
        'icon',
        'is_popular',
        'is_available',
    ];

    protected $casts = [
        'price_per_portion' => 'float',
        'calories' => 'integer',
        'is_popular' => 'boolean',
        'is_available' => 'boolean',
    ];
}
