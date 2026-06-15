"use client";
import { Star } from "lucide-react";
import { FadeIn } from "@/components/animations/FadeIn";
import { Stagger, StaggerItem } from "@/components/animations/Stagger";

const testimonials = [
  {
    quote:
      "I was turned down by three other agencies who didn't understand what a CAD drafter even does. Contractor's Choice got me professional liability coverage in a single phone call — and for $400 less per year than I expected.",
    name: "David Chen",
    title: "Owner",
    company: "Precision CAD Drafting",
    location: "Austin, TX",
    rating: 5,
  },
  {
    quote:
      "When a general contractor claimed my structural drawings had dimension errors, my E&O policy through Contractor's Choice covered my legal defense and the settlement. The claims team called me back within 45 minutes.",
    name: "Maria Santos",
    title: "Freelance Architectural Drafter",
    company: "",
    location: "Denver, CO",
    rating: 5,
  },
  {
    quote:
      "We needed workers' comp and general liability for our 8-person drafting firm, plus coverage for our plotters and workstations. They bundled everything into one policy that costs less than what we were paying for liability alone.",
    name: "James Whitfield",
    title: "Principal",
    company: "Whitfield & Associates Drafting",
    location: "Phoenix, AZ",
    rating: 5,
  },
];

export function Testimonials() {
  return (
    <section className="py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <FadeIn className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-heading font-bold text-foreground mb-4">
            What Drafting Professionals Say About Us
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Real feedback from real drafting professionals who trust us with
            their business protection.
          </p>
        </FadeIn>

        <Stagger
          className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8"
          staggerDelay={0.15}
        >
          {testimonials.map((t) => (
            <StaggerItem key={t.name}>
              <div className="h-full p-6 md:p-8 bg-card rounded-xl border border-border">
                {/* Stars */}
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star
                      key={i}
                      className="w-4 h-4 fill-primary text-primary"
                    />
                  ))}
                </div>

                {/* Quote */}
                <p className="text-foreground leading-relaxed mb-6 text-sm md:text-base">
                  &ldquo;{t.quote}&rdquo;
                </p>

                {/* Attribution */}
                <div className="border-t border-border pt-4">
                  <p className="font-semibold text-foreground">{t.name}</p>
                  <p className="text-sm text-muted-foreground">
                    {t.title}
                    {t.company && `, ${t.company}`}
                  </p>
                  <p className="text-sm text-muted-foreground">{t.location}</p>
                </div>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
