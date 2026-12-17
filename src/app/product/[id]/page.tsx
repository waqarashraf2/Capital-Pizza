import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PRODUCTS } from "@/data/menu";
import { ProductDetailClient } from "@/components/product/ProductDetailClient";

export function generateStaticParams() {
  const ids = new Set<string>();
  for (const product of PRODUCTS) {
    ids.add(product.id);
    if (product.slug) ids.add(product.slug);
  }
  // Ensure MySQL slug alias is also pre-generated
  ids.add("capital-pizza-royal-supreme");
  return Array.from(ids).map((id) => ({ id }));
}

function findProductByParam(id: string) {
  if (id === "capital-pizza-royal-supreme") {
    return PRODUCTS.find((p) => p.id === "capital-special-supreme") || PRODUCTS[0];
  }
  return PRODUCTS.find((p) => p.id === id || p.slug === id);
}

export function generateMetadata({
  params,
}: {
  params: { id: string };
}): Metadata {
  const product = findProductByParam(params.id);
  if (!product) {
    return { title: "Product Not Found | Capital Piza" };
  }
  return {
    title: `${product.name} — Rs. ${product.basePrice} | Capital Piza`,
    description: `${product.description} Order online from Capital Piza Adda Naya Lahore, Gojra.`,
    openGraph: {
      title: `${product.name} | Capital Piza`,
      description: product.description,
      images: [product.image],
    },
  };
}

export default function ProductPage({ params }: { params: { id: string } }) {
  const product = findProductByParam(params.id);
  if (!product) {
    notFound();
  }

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description,
    image: product.image,
    brand: { "@type": "Brand", name: "Capital Piza" },
    offers: {
      "@type": "Offer",
      priceCurrency: "PKR",
      price: product.basePrice,
      availability: "https://schema.org/InStock",
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ProductDetailClient product={product} />
    </>
  );
}
