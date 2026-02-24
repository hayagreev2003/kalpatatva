import { Leaf, Shield, Users, Truck, Award, Recycle } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const features = [
  {
    icon: Leaf,
    title: "100% Certified Organic",
    description:
      "Every product carries organic certification. No synthetic pesticides, no artificial fertilizers — just pure, natural cultivation.",
    color: "bg-brand-50 text-brand-600",
    border: "border-brand-200",
  },
  {
    icon: Shield,
    title: "Rigorous Quality Testing",
    description:
      "All products undergo multi-stage quality checks — from farm inspection to packaging — ensuring you receive only the finest.",
    color: "bg-blue-50 text-blue-600",
    border: "border-blue-200",
  },
  {
    icon: Users,
    title: "Farmer-First Approach",
    description:
      "We partner directly with small-scale farmers, ensuring fair prices and supporting sustainable livelihoods in rural India.",
    color: "bg-earth-50 text-earth-600",
    border: "border-earth-200",
  },
  {
    icon: Award,
    title: "Traditional Varieties Preserved",
    description:
      "We actively source and promote heirloom and traditional varieties to protect India's rich agricultural biodiversity.",
    color: "bg-purple-50 text-purple-600",
    border: "border-purple-200",
  },
  {
    icon: Truck,
    title: "Farm to Doorstep Freshness",
    description:
      "Minimal intermediaries mean shorter supply chains. Your products reach you fresher, retaining maximum nutritional value.",
    color: "bg-orange-50 text-orange-600",
    border: "border-orange-200",
  },
  {
    icon: Recycle,
    title: "Eco-Friendly Packaging",
    description:
      "We use recyclable and biodegradable packaging materials wherever possible, minimizing our environmental footprint.",
    color: "bg-teal-50 text-teal-600",
    border: "border-teal-200",
  },
];

const stats = [
  { value: "23+", label: "Organic Products" },
  { value: "50+", label: "Partner Farmers" },
  { value: "1000+", label: "Happy Families" },
  { value: "5+", label: "States Served" },
];

export default function WhyUs() {
  return (
    <section id="why-us" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <Badge variant="organic" className="mb-4">Why Choose Us</Badge>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            The Kalpatatva{" "}
            <span className="text-brand-600">Difference</span>
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            We don&apos;t just sell organic food — we stand for a healthier you,
            thriving farmers, and a greener planet.
          </p>
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
          {features.map((feature) => (
            <div
              key={feature.title}
              className={`p-6 rounded-2xl border ${feature.border} bg-white hover:shadow-lg transition-shadow duration-300 group`}
            >
              <div
                className={`w-12 h-12 rounded-xl ${feature.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}
              >
                <feature.icon className="w-6 h-6" />
              </div>
              <h3 className="font-display text-lg font-bold text-gray-900 mb-2">
                {feature.title}
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        {/* Stats Bar */}
        <div className="bg-gradient-to-r from-brand-800 to-brand-600 rounded-3xl p-8 md:p-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="font-display text-4xl md:text-5xl font-bold text-white mb-1">
                  {stat.value}
                </div>
                <div className="text-brand-200 text-sm font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Testimonial / Quote */}
        <div className="mt-16 max-w-3xl mx-auto text-center">
          <blockquote className="relative">
            <span className="absolute -top-6 left-0 text-8xl text-brand-200 font-serif leading-none select-none">&ldquo;</span>
            <p className="text-2xl font-display text-gray-800 italic leading-relaxed px-8">
              We believe that when you eat pure, you live pure. Kalpatatva is not
              just food — it&apos;s a promise to your family and to the earth.
            </p>
            <footer className="mt-6 text-brand-600 font-semibold">
              — Kalpatatva Team, Hyderabad
            </footer>
          </blockquote>
        </div>
      </div>
    </section>
  );
}
