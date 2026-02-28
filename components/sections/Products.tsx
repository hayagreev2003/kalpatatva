"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { products, categories } from "@/lib/products";
import { cn } from "@/lib/utils";

function ProductCard({ product }: { product: (typeof products)[0] }) {
  return (
    <Link href={`/${product.id}`}>
      <Card className="group cursor-pointer overflow-hidden hover:-translate-y-1 transition-all duration-300 border-0 shadow-md hover:shadow-xl h-full">
      <div className="relative h-52 overflow-hidden rounded-t-2xl">
        <div className="absolute inset-0 pointer-events-none transition-transform duration-500 group-hover:scale-105">
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover"
            unoptimized
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />

        <div className="absolute top-3 left-3">
          <span className="bg-brand-600 text-white text-xs font-semibold px-2.5 py-1 rounded-full">
            Organic
          </span>
        </div>

        <div className="absolute bottom-3 left-3 flex flex-wrap gap-1.5">
          {product.tags.slice(0, 2).map((tag) => (
            <span
              key={tag}
              className="bg-white/90 text-gray-800 text-xs font-medium px-2 py-0.5 rounded-full backdrop-blur-sm"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      <CardContent className="p-5">
        <p className="text-xs text-brand-600 font-semibold uppercase tracking-wider mb-1">
          {product.tagline}
        </p>
        <h3 className="font-display text-xl font-bold text-gray-900 mb-2">
          {product.name}
        </h3>
        <p className="text-sm text-gray-600 leading-relaxed line-clamp-3">
          {product.description}
        </p>
        <p className="mt-3 text-xs font-semibold text-brand-600">
          View details
        </p>
      </CardContent>
    </Card>
    </Link>
  );
}

export default function Products() {
  const [activeCategory, setActiveCategory] = useState<"millets" | "rice" | "spices">("millets");

  const filtered = products.filter((p) => p.category === activeCategory);

  return (
    <section id="products" className="py-24 bg-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-14">
          <Badge variant="organic" className="mb-4">Our Products</Badge>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Pure Organic{" "}
            <span className="text-brand-600">Goodness</span>
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Every product is carefully sourced from certified organic farms,
            ensuring you get nature&apos;s best without compromise.
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={cn(
                "group flex items-center gap-2 px-6 py-3 rounded-full font-semibold text-sm transition-all duration-300 border-2",
                activeCategory === cat.id
                  ? "bg-brand-600 border-brand-600 text-white shadow-lg shadow-brand-200"
                  : "bg-white border-brand-200 text-gray-700 hover:border-brand-400 hover:text-brand-700"
              )}
            >
              <span className="text-lg">{cat.icon}</span>
              {cat.label}
              <span
                className={cn(
                  "text-xs px-1.5 py-0.5 rounded-full font-medium",
                  activeCategory === cat.id
                    ? "bg-white/20 text-white"
                    : "bg-brand-100 text-brand-700"
                )}
              >
                {products.filter((p) => p.category === cat.id).length}
              </span>
            </button>
          ))}
        </div>

        {/* Category description */}
        <div className="text-center mb-10">
          <p className="text-gray-500 text-sm italic">
            {categories.find((c) => c.id === activeCategory)?.description}
          </p>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filtered.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {/* Enquiry CTA */}
        <div className="mt-16 text-center bg-gradient-to-r from-brand-600 to-brand-700 rounded-3xl p-10 text-white">
          <h3 className="font-display text-3xl font-bold mb-3">
            Interested in bulk orders?
          </h3>
          <p className="text-green-100 mb-6 text-lg">
            We supply to retailers, restaurants, and health-food stores. Get in
            touch for wholesale pricing and custom packaging.
          </p>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 bg-white text-brand-700 font-bold px-8 py-3.5 rounded-full hover:bg-green-50 transition-colors shadow-lg"
          >
            Contact for Wholesale
          </a>
        </div>
      </div>
    </section>
  );
}
