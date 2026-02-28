import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { products, getProductById } from "@/lib/products";
import Navbar from "@/components/sections/Navbar";
import { CheckCircle2, ArrowLeft } from "lucide-react";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductById(slug);
  if (!product) return { title: "Product" };
  return {
    title: product.name,
    description: product.tagline + " — " + product.description.slice(0, 155),
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductById(slug);
  if (!product) notFound();

  return (
    <main className="min-h-screen bg-cream">
      {/* <Navbar /> */}
      <div className="max-w-4xl mx-auto px-2 sm:px-3 lg:px-4 py-4 md:py-6">
        <Link
          href="/#products"
          className="sticky top-4 left-4 ml-4 z-10 bg-cream px-4 py-2 rounded-full inline-flex items-center gap-2 text-brand-700 font-semibold hover:text-brand-800 mb-8 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to products
        </Link>

        <article className="bg-white rounded-3xl shadow-lg overflow-hidden">
          <div className="relative h-64 sm:h-80 md:h-96">
            <Image
              src={product.image}
              alt={product.name}
              fill
              className="object-cover"
              unoptimized
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
              <span className="inline-block bg-brand-600 text-white text-xs font-semibold px-2.5 py-1 rounded-full mb-3">
                Organic
              </span>
              <h1 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-white drop-shadow-md">
                {product.name}
              </h1>
              <p className="text-green-100 text-lg mt-1">{product.tagline}</p>
            </div>
          </div>

          <div className="p-6 md:p-8">
            <p className="text-gray-600 leading-relaxed text-lg mb-8">
              {product.description}
            </p>

            <div className="mb-8">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">
                Benefits
              </h2>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {product.benefits.map((benefit) => (
                  <li key={benefit} className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-brand-600 shrink-0" />
                    <span className="text-gray-700">{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="text-lg font-semibold text-gray-900 mb-3">Tags</h2>
              <div className="flex flex-wrap gap-2">
                {product.tags.map((tag) => (
                  <span
                    key={tag}
                    className="bg-brand-100 text-brand-800 text-sm font-medium px-3 py-1.5 rounded-full"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </article>
      </div>
    </main>
  );
}
