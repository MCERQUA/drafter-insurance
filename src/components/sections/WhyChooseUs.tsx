"use client";
import { HardHat, Clock, FileCheck, Phone } from "lucide-react";
import { FadeIn } from "@/components/animations/FadeIn";
import { Stagger, StaggerItem } from "@/components/animations/Stagger";

const reasons = [
  {
    icon: HardHat,
    title: "Former Contractor Expertise",
    description:
      "Founded by a former contractor who understands the risks drafting professionals face. We don't just sell insurance — we've lived the industry.",
  },
  {
    icon: Clock,
    title: "15-Minute Quote Turnaround",
    description:
      "No waiting days for a response. Submit your information and receive personalized quotes from A-rated carriers within 15 minutes.",
  },
  {
    icon: FileCheck,
    title: "Same-Day Certificates of Insurance",
    description:
      "Need proof of insurance for a project bid? We issue COIs the same day you purchase your policy. Start bidding on contracts immediately.",
  },
  {
    icon: Phone,
    title: "2-Hour Claims Response",
    description:
      "When something goes wrong, you need answers fast. Our 2-hour claims response guarantee means you're never left waiting when it matters most.",
  },
];

export function WhyChooseUs() {
  return (
    <section className="py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <FadeIn className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-heading font-bold text-foreground mb-4">
            Why Drafting Professionals Choose Us
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Contractor&apos;s Choice Agency delivers specialized insurance expertise
            that general agencies simply can&apos;t match.
          </p>
        </FadeIn>

        <Stagger
          className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8"
          staggerDelay={0.1}
        >
          {reasons.map((reason) => (
            <StaggerItem key={reason.title}>
              <div className="p-8 bg-card rounded-xl border border-border hover:border-primary/20 transition-all duration-300">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-5">
                  <reason.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-heading font-semibold text-foreground mb-3">
                  {reason.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {reason.description}
                </p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
