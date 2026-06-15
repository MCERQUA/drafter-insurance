"use client";
import { FileText, GitCompare, CheckCircle } from "lucide-react";
import { FadeIn } from "@/components/animations/FadeIn";
import { Stagger, StaggerItem } from "@/components/animations/Stagger";

const steps = [
  {
    number: "01",
    icon: FileText,
    title: "Request Your Quote",
    description:
      "Tell us about your drafting business — what type of work you do, how many people are on your team, and what coverage you need. It takes less than 5 minutes.",
  },
  {
    number: "02",
    icon: GitCompare,
    title: "Compare A-Rated Options",
    description:
      "We shop multiple A-rated carriers to find you the best coverage at the most competitive rate. You'll receive your personalized quotes within 15 minutes.",
  },
  {
    number: "03",
    icon: CheckCircle,
    title: "Get Covered Today",
    description:
      "Choose the policy that fits. We'll issue your certificate of insurance the same day so you can start bidding on contracts immediately.",
  },
];

export function HowItWorks() {
  return (
    <section className="py-24 md:py-32 bg-card/30">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <FadeIn className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-heading font-bold text-foreground mb-4">
            Get Protected in 3 Simple Steps
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            From quote request to certificate in hand — our streamlined process
            gets you covered fast.
          </p>
        </FadeIn>

        <Stagger
          className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12"
          staggerDelay={0.2}
        >
          {steps.map((step) => (
            <StaggerItem key={step.number}>
              <div className="relative text-center md:text-left">
                {/* Step number */}
                <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 border border-primary/20 rounded-2xl mb-6">
                  <span className="text-2xl font-heading font-bold text-primary">
                    {step.number}
                  </span>
                </div>

                {/* Connector line (desktop only) */}
                {step.number !== "03" && (
                  <div className="hidden md:block absolute top-8 left-[calc(100%_-_2rem)] w-[calc(100%_-_6rem)] h-px bg-border" />
                )}

                <h3 className="text-xl font-heading font-semibold text-foreground mb-3">
                  {step.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {step.description}
                </p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
