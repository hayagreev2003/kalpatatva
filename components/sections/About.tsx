import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2 } from "lucide-react";

const values = [
  "Sourced directly from certified organic farmers",
  "No artificial preservatives or additives",
  "Traditional farming methods preserved",
  "Supporting rural farming communities",
  "Sustainable and eco-friendly packaging",
  "Rigorous quality testing at every step",
];

export default function About() {
  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Image collage */}
          <div className="relative">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="relative h-64 rounded-2xl overflow-hidden">
                  <Image
                    src="https://images.unsplash.com/photo-1500937386664-56d1dfef3854?w=600&q=80"
                    alt="Organic grain field at harvest"
                    fill
                    className="object-cover hover:scale-105 transition-transform duration-500"
                    unoptimized
                  />
                </div>
                <div className="relative h-40 rounded-2xl overflow-hidden">
                  <Image
                    src="https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=600&q=80"
                    alt="Assorted organic spices"
                    fill
                    className="object-cover hover:scale-105 transition-transform duration-500"
                    unoptimized
                  />
                </div>
              </div>
              <div className="space-y-4 mt-8">
                <div className="relative h-40 rounded-2xl overflow-hidden">
                  <Image
                    src="https://images.unsplash.com/photo-1686820740687-426a7b9b2043?w=600&q=80"
                    alt="Organic rice grains close-up"
                    fill
                    className="object-cover hover:scale-105 transition-transform duration-500"
                    unoptimized
                  />
                </div>
                <div className="relative h-64 rounded-2xl overflow-hidden">
                  <Image
                    src="https://images.unsplash.com/photo-1755598603202-f6c6e02aa16b?w=600&q=80"
                    alt="Indian farmer with harvest"
                    fill
                    className="object-cover hover:scale-105 transition-transform duration-500"
                    unoptimized
                  />
                </div>
              </div>
            </div>

            {/* Floating badge */}
            <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 bg-brand-600 text-white rounded-2xl px-6 py-4 shadow-xl text-center">
              <div className="text-3xl font-bold font-display">100%</div>
              <div className="text-sm text-green-100">Certified Organic</div>
            </div>
          </div>

          {/* Content */}
          <div className="pt-8 lg:pt-0">
            <Badge variant="organic" className="mb-4">Our Story</Badge>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
              Rooted in Tradition,{" "}
              <span className="text-brand-600">Grown with Purpose</span>
            </h2>

            <p className="text-gray-600 text-lg leading-relaxed mb-6">
              Kalpatatva was born from a simple belief — that the best food comes
              from the earth, untouched and unadulterated. We partner with small-scale
              organic farmers across India to bring ancient grains and spices back
              to your table.
            </p>

            <p className="text-gray-600 leading-relaxed mb-8">
              Every grain of millet, every cup of rice, and every pinch of spice
              carries the integrity of traditional farming practices and the care of
              farmers who treat their land as a living legacy. Based in Hyderabad,
              we are committed to making pure organic nutrition accessible to every
              household.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {values.map((value) => (
                <div key={value} className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-brand-600 shrink-0 mt-0.5" />
                  <span className="text-sm text-gray-700">{value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
