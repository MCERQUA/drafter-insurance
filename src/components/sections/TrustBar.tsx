"use client";
import { Shield, MapPin, Award, Clock, Phone } from "lucide-react";
import { Stagger, StaggerItem } from "@/components/animations/Stagger";

const trustItems = [
  {
    icon: Shield,
    text: "20+ Years Protecting Professionals",
  },
  {
    icon: MapPin,
    text: "Licensed All 50 States",
  },
  {
    icon: Award,
    text: "A-Rated Carriers Only",
  },
  {
    icon: Clock,
    text: "15-Minute Quote Turnaround",
  },
  {
    icon: Phone,
    text: "2-Hour Claims Response",
  },
];

export function TrustBar() {
  return (
    <section className="border-y border-border bg-card/50">
      <Stagger
        className="max-w-7xl mx-auto px-4 md:px-6 py-6 md:py-8"
        staggerDelay={0.1}
      >
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 md:gap-8">
          {trustItems.map((item) => (
            <StaggerItem key={item.text}>
              <div className="flex items-center gap-3 justify-center">
                <item.icon className="w-5 h-5 text-primary shrink-0" />
                <span className="text-sm text-muted-foreground font-medium text-center">
                  {item.text}
                </span>
              </div>
            </StaggerItem>
          ))}
        </div>
      </Stagger>
    </section>
  );
}
