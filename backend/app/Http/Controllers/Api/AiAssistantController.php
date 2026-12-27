<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Product;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Http;

class AiAssistantController extends Controller
{
    public function chat(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'message' => 'required|string|max:500',
        ]);

        $userMsg = trim($validated['message']);
        $products = Product::where('in_stock', true)->get();

        $menuSummary = $products->map(fn ($p) => "- {$p->name} (Rs. {$p->base_price}, {$p->dietary}, slug: {$p->slug}): {$p->description}")
            ->implode("\n");

        $geminiKey = config('services.gemini.key');
        $geminiModel = config('services.gemini.model', 'gemini-2.0-flash');

        // 1. Try Gemini AI if API key is configured on the server
        if (!empty($geminiKey)) {
            try {
                $systemPrompt = "You are Capital Piza's friendly ordering assistant (Adda Naya Lahore, Gojra). Reply concisely in Roman Urdu or English matching the user. Recommend ONLY items from this live menu:\n{$menuSummary}\nAlways include exact prices in Rs.";

                $res = Http::timeout(12)->post(
                    "https://generativelanguage.googleapis.com/v1beta/models/{$geminiModel}:generateContent?key={$geminiKey}",
                    [
                        'contents' => [
                            ['role' => 'user', 'parts' => [['text' => $systemPrompt . "\n\nCustomer: " . $userMsg]]],
                        ],
                    ]
                );

                if ($res->ok()) {
                    $replyText = data_get($res->json(), 'candidates.0.content.parts.0.text');
                    if (!empty($replyText)) {
                        return response()->json([
                            'status' => 'success',
                            'source' => 'gemini',
                            'reply' => trim($replyText),
                            'recommended' => $this->pickRecommended($products, $userMsg),
                        ]);
                    }
                }
            } catch (\Throwable $e) {
                // Fall through to zero-cost smart menu recommender
            }
        }

        // 2. Smart built-in recommender (always works, zero API cost)
        $recommended = $this->pickRecommended($products, $userMsg);
        $names = collect($recommended)->map(fn ($p) => "{$p['name']} (Rs. {$p['base_price']})")->implode(', ');

        $reply = $names
            ? "Aapke taste ke mutabiq yeh fresh stone-oven items best rahenge: {$names}. Kisi bhi item par click karke foran order kar sakte hain!"
            : "Capital Piza mein khush aamdeed! Aap spicy pizza, crispy zinger burger, ya family deal mein se kya try karna chahenge?";

        return response()->json([
            'status' => 'success',
            'source' => 'smart-menu',
            'reply' => $reply,
            'recommended' => $recommended,
        ]);
    }

    private function pickRecommended($products, string $query): array
    {
        $q = strtolower($query);
        $scored = $products->map(function ($p) use ($q) {
            $score = $p->is_popular ? 2 : 0;
            $haystack = strtolower($p->name . ' ' . $p->description . ' ' . $p->dietary . ' ' . $p->slug);

            foreach (['spicy', 'tikka', 'fajita', 'burger', 'zinger', 'beef', 'smash', 'fries', 'cheese', 'veg', 'pizza', 'supreme'] as $kw) {
                if (str_contains($q, $kw) && str_contains($haystack, $kw)) {
                    $score += 5;
                }
            }
            if ((str_contains($q, 'cheap') || str_contains($q, 'sasta') || str_contains($q, 'budget') || str_contains($q, '500') || str_contains($q, '600')) && $p->base_price <= 800) {
                $score += 4;
            }
            return ['product' => $p, 'score' => $score];
        })->sortByDesc('score')->take(3)->values();

        return $scored->map(fn ($row) => [
            'id' => $row['product']->slug ?: (string) $row['product']->id,
            'name' => $row['product']->name,
            'base_price' => (float) $row['product']->base_price,
            'image_url' => $row['product']->image_url,
        ])->all();
    }
}
