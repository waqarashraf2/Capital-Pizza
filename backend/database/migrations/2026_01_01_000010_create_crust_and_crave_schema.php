<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        // 1. Categories
        Schema::create('categories', function (Blueprint $table) {
            $table->id();
            $table->string('name');
            $table->string('slug')->unique();
            $table->text('description')->nullable();
            $table->string('icon')->nullable();
            $table->string('badge')->nullable();
            $table->integer('sort_order')->default(0);
            $table->boolean('is_active')->default(true);
            $table->timestamps();
        });

        // 2. Products
        Schema::create('products', function (Blueprint $table) {
            $table->id();
            $table->foreignId('category_id')->constrained()->cascadeOnDelete();
            $table->string('name');
            $table->string('slug')->unique();
            $table->text('description');
            $table->decimal('base_price', 8, 2);
            $table->string('image_url');
            $table->integer('calories')->nullable();
            $table->boolean('is_popular')->default(false);
            $table->boolean('is_chef_special')->default(false);
            $table->boolean('is_customizable')->default(false);
            $table->enum('dietary', ['veg', 'non-veg', 'spicy', 'halal'])->default('non-veg');
            $table->boolean('in_stock')->default(true);
            $table->integer('prep_time_minutes')->default(15);
            $table->timestamps();
        });

        // 3. Crust Types
        Schema::create('crust_types', function (Blueprint $table) {
            $table->id();
            $table->string('name');
            $table->string('slug')->unique();
            $table->string('description')->nullable();
            $table->decimal('extra_price', 6, 2)->default(0.00);
            $table->string('badge')->nullable();
            $table->boolean('is_active')->default(true);
            $table->timestamps();
        });

        // 4. Toppings
        Schema::create('toppings', function (Blueprint $table) {
            $table->id();
            $table->string('name');
            $table->string('topping_key')->unique();
            $table->enum('category', ['meat', 'veg', 'cheese_extra']);
            $table->decimal('price_per_portion', 6, 2);
            $table->integer('calories')->default(0);
            $table->string('icon')->nullable();
            $table->boolean('is_popular')->default(false);
            $table->boolean('is_available')->default(true);
            $table->timestamps();
        });

        // 5. Inventories
        Schema::create('inventories', function (Blueprint $table) {
            $table->id();
            $table->string('ingredient_name');
            $table->string('unit');
            $table->decimal('current_stock', 10, 2);
            $table->decimal('min_threshold', 10, 2);
            $table->boolean('is_available')->default(true);
            $table->string('category')->nullable();
            $table->timestamps();
        });

        // 6. Orders
        Schema::create('orders', function (Blueprint $table) {
            $table->id();
            $table->string('order_number')->unique();
            $table->enum('order_type', ['delivery', 'takeaway'])->default('delivery');
            $table->enum('status', ['received', 'cooking', 'ready', 'dispatched', 'delivered', 'cancelled'])->default('received');
            $table->decimal('subtotal', 8, 2);
            $table->decimal('tax', 8, 2);
            $table->decimal('delivery_fee', 8, 2)->default(0.00);
            $table->decimal('discount', 8, 2)->default(0.00);
            $table->string('coupon_code')->nullable();
            $table->decimal('total_amount', 8, 2);
            $table->enum('payment_method', ['cod', 'card', 'wallet'])->default('card');
            $table->boolean('is_paid')->default(false);
            $table->string('customer_name');
            $table->string('customer_phone');
            $table->string('customer_email')->nullable();
            $table->text('delivery_address');
            $table->string('delivery_area')->nullable();
            $table->decimal('latitude', 10, 7)->nullable();
            $table->decimal('longitude', 10, 7)->nullable();
            $table->text('special_instructions')->nullable();
            $table->string('rider_name')->nullable();
            $table->string('rider_phone')->nullable();
            $table->timestamps();
        });

        // 7. Order Items
        Schema::create('order_items', function (Blueprint $table) {
            $table->id();
            $table->foreignId('order_id')->constrained()->cascadeOnDelete();
            $table->foreignId('product_id')->constrained()->cascadeOnDelete();
            $table->integer('quantity')->default(1);
            $table->decimal('unit_price', 8, 2);
            $table->decimal('total_price', 8, 2);
            $table->timestamps();
        });

        // 8. Order Item Customizations
        Schema::create('order_item_customizations', function (Blueprint $table) {
            $table->id();
            $table->foreignId('order_item_id')->constrained()->cascadeOnDelete();
            $table->string('size');
            $table->string('crust');
            $table->string('sauce');
            $table->string('cheese');
            $table->json('toppings_json')->nullable();
            $table->text('special_instructions')->nullable();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('order_item_customizations');
        Schema::dropIfExists('order_items');
        Schema::dropIfExists('orders');
        Schema::dropIfExists('inventories');
        Schema::dropIfExists('toppings');
        Schema::dropIfExists('crust_types');
        Schema::dropIfExists('products');
        Schema::dropIfExists('categories');
    }
};
