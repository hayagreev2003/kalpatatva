"use client";

import { ArrowDown, Leaf, Shield, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import Image from "next/image";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden"
    >
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1586201375761-83865001e31c?w=1920&q=85"
          alt="Organic grains and millets background"
          fill
          priority
          className="object-cover"
          unoptimized
        />
        <div className="absolute inset-0 bg-gradient-to-r from-brand-950/90 via-brand-900/75 to-brand-800/40" />
      </div>

      {/* Floating organic shapes */}
      <div className="absolute top-24 right-8 md:right-24 w-72 h-72 bg-brand-400/10 rounded-full blur-3xl animate-float" />
      <div className="absolute bottom-24 right-4 md:right-12 w-48 h-48 bg-earth-400/15 rounded-full blur-2xl animate-float" style={{ animationDelay: "3s" }} />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 w-full">
        <div className="max-w-3xl">
          {/* Tag */}
          <div className="inline-flex items-center gap-2 bg-brand-500/20 backdrop-blur-sm border border-brand-400/30 text-brand-200 rounded-full px-4 py-1.5 text-sm font-medium mb-6">
            <Leaf className="w-3.5 h-3.5" />
            100% Certified Organic
          </div>

          <h1 className="font-display text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight mb-6">
            Nature&apos;s Finest,{" "}
            <span className="text-brand-300">Purely Organic</span>
          </h1>

          <p className="text-lg md:text-xl text-green-100/90 leading-relaxed mb-8 max-w-2xl">
            From the fertile soils of India, Kalpatatva brings you premium organic
            millets, rice, and spices — nourishing your family the way nature
            intended, untouched by chemicals.
          </p>

          {/* Stats */}
          <div className="flex flex-wrap gap-6 mb-10">
            {[
              { icon: Leaf, label: "Certified Organic", value: "100%" },
              { icon: Shield, label: "Chemical Free", value: "Zero" },
              { icon: Heart, label: "Trusted by Families", value: "1000+" },
            ].map(({ icon: Icon, label, value }) => (
              <div key={label} className="flex items-center gap-3">
                <div className="w-10 h-10 bg-brand-500/30 rounded-full flex items-center justify-center">
                  <Icon className="w-5 h-5 text-brand-300" />
                </div>
                <div>
                  <div className="text-white font-bold text-lg leading-none">{value}</div>
                  <div className="text-green-200/70 text-xs">{label}</div>
                </div>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap gap-4">
            <Button size="lg" asChild>
              <a href="#products">Explore Products</a>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-white text-white hover:bg-white hover:text-brand-700"
              asChild
            >
              <a href="#about">Our Story</a>
            </Button>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <a
        href="#about"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/60 hover:text-white transition-colors animate-bounce"
        aria-label="Scroll down"
      >
        <ArrowDown className="w-6 h-6" />
      </a>
    </section>
  );
}
