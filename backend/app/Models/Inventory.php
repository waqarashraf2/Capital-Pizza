<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Inventory extends Model
{
    use HasFactory;

    protected $fillable = [
        'ingredient_name',
        'unit',
        'current_stock',
        'min_threshold',
        'is_available',
        'category',
    ];

    protected $casts = [
        'current_stock' => 'float',
        'min_threshold' => 'float',
        'is_available' => 'boolean',
    ];
}
