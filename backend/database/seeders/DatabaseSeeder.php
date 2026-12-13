<?php

namespace Database\Seeders;

use App\Models\Category;
use App\Models\Product;
use App\Models\CrustType;
use App\Models\Topping;
use App\Models\Inventory;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        // 1. Admin User
        User::firstOrCreate(
            ['email' => 'admin@capitalpizza.pk'],
            [
                'name' => 'Capital Pizza Manager',
                'password' => Hash::make('password123'),
            ]
        );

        // 2. Categories
        $pizzasCat = Category::create([
            'name' => 'Capital Special Pizzas',
            'slug' => 'pizzas',
            'description' => 'Stone-baked freshly hand-stretched crusts with rich mozzarella & chicken chunks',
            'icon' => 'Pizza',
            'badge' => 'Hot Selling',
            'sort_order' => 1,
            'is_active' => true,
        ]);

        $burgersCat = Category::create([
            'name' => 'Crispy & Smash Burgers',
            'slug' => 'burgers',
            'description' => 'Double smash beef & zinger crispy buttermilk burgers on fresh buns',
            'icon' => 'Beef',
            'badge' => 'Chef Choice',
            'sort_order' => 2,
            'is_active' => true,
        ]);

        $sidesCat = Category::create([
            'name' => 'Loaded Sides & Fries',
            'slug' => 'sides',
            'description' => 'Crispy curly fries, loaded molten cheese fries, and garlic herb bread',
            'icon' => 'UtensilsCrossed',
            'sort_order' => 3,
            'is_active' => true,
        ]);

        $dessertsCat = Category::create([
            'name' => 'Desserts & Shakes',
            'slug' => 'desserts',
            'description' => 'Warm molten chocolate lava cake and thick chilled shakes',
            'icon' => 'Cake',
            'sort_order' => 4,
            'is_active' => true,
        ]);

        $drinksCat = Category::create([
            'name' => 'Chilled Refreshers',
            'slug' => 'drinks',
            'description' => 'Gourmet mint margaritas, soft drinks, and mineral water',
            'icon' => 'GlassWater',
            'sort_order' => 5,
            'is_active' => true,
        ]);

        // 3. Products
        Product::create([
            'category_id' => $pizzasCat->id,
            'name' => 'Capital Pizza Royal Supreme',
            'slug' => 'capital-pizza-royal-supreme',
            'description' => 'Capital signature combination of chicken tikka, fajita chunks, beef pepperoni, smoked sausages, black olives, mushrooms, capsicum, and 100% mozzarella cheese pull.',
            'base_price' => 1199,
            'image_url' => 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?q=80&w=1000&auto=format&fit=crop',
            'calories' => 890,
            'is_popular' => true,
            'is_chef_special' => true,
            'is_customizable' => true,
            'dietary' => 'non-veg',
            'in_stock' => true,
            'prep_time_minutes' => 15,
        ]);

        Product::create([
            'category_id' => $pizzasCat->id,
            'name' => 'Desi Chicken Tikka Boti Pizza',
            'slug' => 'chicken-tikka-feast',
            'description' => 'Traditional spicy charcoal-grilled marinated chicken tikka chunks, sliced red onions, green chilies, coriander, and thick mozzarella on golden crust.',
            'base_price' => 1099,
            'image_url' => 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?q=80&w=1000&auto=format&fit=crop',
            'calories' => 940,
            'is_popular' => true,
            'is_chef_special' => true,
            'is_customizable' => true,
            'dietary' => 'spicy',
            'in_stock' => true,
            'prep_time_minutes' => 16,
        ]);

        Product::create([
            'category_id' => $pizzasCat->id,
            'name' => 'Smoky Chicken Fajita Overload',
            'slug' => 'chicken-fajita-overload',
            'description' => 'Tender chicken fajita chunks, sautéed bell peppers, onions, imported black olives, and secret Capital herb sauce.',
            'base_price' => 1099,
            'image_url' => 'https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=1000&auto=format&fit=crop',
            'calories' => 880,
            'is_popular' => true,
            'is_chef_special' => false,
            'is_customizable' => true,
            'dietary' => 'non-veg',
            'in_stock' => true,
            'prep_time_minutes' => 15,
        ]);

        Product::create([
            'category_id' => $burgersCat->id,
            'name' => 'Capital Mega Zinger Crunch Burger',
            'slug' => 'capital-zinger-burger',
            'description' => 'Extra crispy fried chicken fillet dipped in secret spicy sauce, iceberg lettuce, melted cheese slice, and butter-toasted sesame bun.',
            'base_price' => 550,
            'image_url' => 'https://images.unsplash.com/photo-1625813506062-0aeb1d7a094b?q=80&w=1000&auto=format&fit=crop',
            'calories' => 780,
            'is_popular' => true,
            'is_chef_special' => true,
            'is_customizable' => false,
            'dietary' => 'spicy',
            'in_stock' => true,
            'prep_time_minutes' => 10,
        ]);

        Product::create([
            'category_id' => $burgersCat->id,
            'name' => 'Double Smash Beef Burger',
            'slug' => 'double-smash-beef',
            'description' => 'Two 100% prime beef patties with caramelized crust edges, double American cheese slices, caramelized onions, and house sauce.',
            'base_price' => 750,
            'image_url' => 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=1000&auto=format&fit=crop',
            'calories' => 890,
            'is_popular' => true,
            'is_chef_special' => false,
            'is_customizable' => false,
            'dietary' => 'non-veg',
            'in_stock' => true,
            'prep_time_minutes' => 12,
        ]);

        Product::create([
            'category_id' => $sidesCat->id,
            'name' => 'Molten Cheddar Loaded Waffle Fries',
            'slug' => 'loaded-cheesy-fries',
            'description' => 'Crispy criss-cut waffle fries loaded with melted cheese sauce, chicken chunks, pickled jalapenos, and garlic mayo drizzle.',
            'base_price' => 480,
            'image_url' => 'https://images.unsplash.com/photo-1585109649139-366815a0d713?q=80&w=1000&auto=format&fit=crop',
            'calories' => 590,
            'is_popular' => true,
            'is_chef_special' => false,
            'is_customizable' => false,
            'dietary' => 'non-veg',
            'in_stock' => true,
            'prep_time_minutes' => 8,
        ]);

        // 4. Crust Types
        CrustType::create(['name' => 'Golden Pan Crust', 'slug' => 'pan', 'extra_price' => 0.00]);
        CrustType::create(['name' => 'Crispy Thin Italian Crust', 'slug' => 'thin', 'extra_price' => 0.00, 'badge' => 'Light']);
        CrustType::create(['name' => 'Mozzarella Cheese Stuffed Crust', 'slug' => 'cheese_stuffed', 'extra_price' => 250, 'badge' => 'Most Popular']);
        CrustType::create(['name' => 'Royal Crown Kabab Crust', 'slug' => 'royal_crown', 'extra_price' => 350, 'badge' => 'Chef Special']);

        // 5. Toppings
        Topping::create(['name' => 'Spicy Chicken Tikka Boti', 'topping_key' => 'chicken_tikka', 'category' => 'meat', 'price_per_portion' => 180, 'calories' => 130, 'is_popular' => true]);
        Topping::create(['name' => 'Smoky Chicken Fajita Chunks', 'topping_key' => 'chicken_fajita', 'category' => 'meat', 'price_per_portion' => 180, 'calories' => 120, 'is_popular' => true]);
        Topping::create(['name' => 'Crispy Beef Pepperoni Slices', 'topping_key' => 'beef_pepperoni', 'category' => 'meat', 'price_per_portion' => 200, 'calories' => 140, 'is_popular' => true]);
        Topping::create(['name' => 'Imported Black Olives', 'topping_key' => 'black_olives', 'category' => 'veg', 'price_per_portion' => 90, 'calories' => 35, 'is_popular' => true]);

        // 6. Inventories
        Inventory::create(['ingredient_name' => 'Mozzarella Cheese', 'unit' => 'kg', 'current_stock' => 50, 'min_threshold' => 10, 'is_available' => true, 'category' => 'Dairy']);
        Inventory::create(['ingredient_name' => 'Fresh Pizza Dough Balls', 'unit' => 'balls', 'current_stock' => 150, 'min_threshold' => 30, 'is_available' => true, 'category' => 'Bakery']);
        Inventory::create(['ingredient_name' => 'Chicken Tikka Meat', 'unit' => 'kg', 'current_stock' => 25, 'min_threshold' => 5, 'is_available' => true, 'category' => 'Meat']);
        Inventory::create(['ingredient_name' => 'Chicken Fajita Meat', 'unit' => 'kg', 'current_stock' => 25, 'min_threshold' => 5, 'is_available' => true, 'category' => 'Meat']);
    }
}
