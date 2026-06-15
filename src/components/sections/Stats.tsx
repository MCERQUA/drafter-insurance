"use client";
import { Counter } from "@/components/animations/Counter";
import { FadeIn } from "@/components/animations/FadeIn";

const stats = [
  { target: 20, suffix: "+", label: "Years Protecting Professionals" },
  { target: 50, suffix: "", label: "States Licensed" },
  { target: 298, suffix: "+", label: "Clients Served" },
  { target: 15, suffix: " Min", label: "Average Quote Time" },
];

export function Stats() {
  return (
    <section className="py-16 md:py-20 border-y border-border bg-card/30">
      <FadeIn className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-4xl md:text-5xl font-heading font-bold text-primary mb-2">
                <Counter
                  target={stat.target}
                  suffix={stat.suffix}
                  duration={2}
                />
              </div>
              <p className="text-sm md:text-base text-muted-foreground font-medium">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </FadeIn>
    </section>
  );
}
