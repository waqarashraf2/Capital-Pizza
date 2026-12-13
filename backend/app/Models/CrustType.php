<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class CrustType extends Model
{
    use HasFactory;

    protected $fillable = [
        'name',
        'slug',
        'description',
        'extra_price',
        'badge',
        'is_active',
    ];

    protected $casts = [
        'extra_price' => 'float',
        'is_active' => 'boolean',
    ];
}
