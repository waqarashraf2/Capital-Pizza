import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PRODUCTS } from "@/data/menu";
import { ProductDetailClient } from "@/components/product/ProductDetailClient";

export function generateStaticParams() {
  return PRODUCTS.map((product) => ({
    id: product.id,
  }));
}

export function generateMetadata({
  params,
}: {
  params: { id: string };
}): Metadata {
  const product = PRODUCTS.find((p) => p.id === params.id);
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
  const product = PRODUCTS.find((p) => p.id === params.id);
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
