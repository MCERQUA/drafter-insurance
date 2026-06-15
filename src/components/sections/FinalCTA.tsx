"use client";
import Link from "next/link";
import { Phone, ArrowRight } from "lucide-react";
import { FadeIn } from "@/components/animations/FadeIn";

export function FinalCTA() {
  return (
    <section className="relative py-24 md:py-32 overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-background to-secondary/5" />
      <div
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage:
            "linear-gradient(hsl(var(--foreground)) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--foreground)) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      <FadeIn className="relative max-w-3xl mx-auto px-4 md:px-6 text-center">
        <h2 className="text-3xl md:text-5xl font-heading font-bold text-foreground mb-4">
          Ready to Protect Your Drafting Business?
        </h2>
        <p className="text-lg text-muted-foreground mb-8 max-w-xl mx-auto">
          Join hundreds of professionals who trust Contractor&apos;s Choice Agency
          for their insurance needs. Get your personalized quote in 15 minutes.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/contact"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-primary text-primary-foreground rounded-lg font-semibold text-lg hover:bg-primary/90 transition-all hover:shadow-lg hover:shadow-primary/20 cursor-pointer"
          >
            Get Your Free Quote
            <ArrowRight className="w-5 h-5" />
          </Link>
          <a
            href="tel:8449675247"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 border border-border text-foreground rounded-lg font-semibold text-lg hover:bg-muted transition-all cursor-pointer"
          >
            <Phone className="w-5 h-5" />
            (844) 967-5247
          </a>
        </div>
      </FadeIn>
    </section>
  );
}
