"use client";

import React from "react";
import { PerfumeCard } from "./PerfumeCard";
import { zodiacPerfumes } from "@/data/perfume-catalog";
import { StructuredData } from "@/components/structured-data";
import type { WithContext, Thing } from "schema-dts";

const PerfumeZodiacGrid = React.memo(function PerfumeZodiacGrid() {
  const jsonLd: WithContext<Thing> = {
    "@context": "https://schema.org",
    "@type": "ItemList" as const,
    itemListElement: zodiacPerfumes.map((p, i) => ({
      "@type": "ListItem" as const,
      position: i + 1,
      item: {
        "@type": "Product" as const,
        name: p.name,
        image: p.images,
        offers: {
          "@type": "Offer" as const,
          priceCurrency: "USD",
          price: p.price.toFixed(2),
          availability: "https://schema.org/InStock",
        },
      },
    })),
  } as WithContext<Thing>;

  const handleAddToCart = React.useCallback((id: number) => {
    // Add to cart functionality (noop in prod, logs in dev)
    if (process.env.NODE_ENV === "development") {
      console.log("add-to-cart", id);
    }
  }, []);

  const handleToggleWishlist = React.useCallback(
    (id: number, wishlisted: boolean) => {
      // Toggle wishlist functionality (noop in prod, logs in dev)
      if (process.env.NODE_ENV === "development") {
        console.log("wishlist", id, wishlisted);
      }
    },
    []
  );

  return (
    <section className="w-full">
      <h1 className="sr-only">Perfume Collection</h1>
      <StructuredData data={jsonLd} />

      {/* full-width brutalist + glassmorphism grid */}
      <ul
        className="
        grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4
        w-full
        border-t border-gray-300
        divide-x divide-y divide-gray-300
        bg-white/25
        backdrop-blur-md
        "
      >
        {zodiacPerfumes.map((p, idx) => (
          <li key={p.id} className="p-8">
            <PerfumeCard
              item={p}
              priority={idx < 4}
              onAddToCart={handleAddToCart}
              onToggleWishlist={handleToggleWishlist}
            />
          </li>
        ))}
      </ul>
    </section>
  );
});

export default PerfumeZodiacGrid;
