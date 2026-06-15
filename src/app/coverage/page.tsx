import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/sections/Navbar";
import { Footer } from "@/components/sections/Footer";
import { FadeIn } from "@/components/animations/FadeIn";
import { Stagger, StaggerItem } from "@/components/animations/Stagger";
import {
  Shield,
  Briefcase,
  Users,
  Car,
  Wrench,
  Building,
  ArrowRight,
  CheckCircle,
  AlertTriangle,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Coverage Options for Drafting Professionals",
  description:
    "Explore insurance coverage options for drafters: professional liability / E&O, general liability, workers' comp, commercial auto, tools & equipment, and BOP.",
};

const coverageItems = [
  {
    icon: Shield,
    title: "Professional Liability / E&O",
    badge: "Most Critical",
    badgeColor: "bg-primary/10 border-primary/30 text-primary",
    description:
      "Errors and omissions insurance protects you when a client claims your drawings, plans, or specifications contained mistakes that caused financial harm. Defense costs alone can reach $50,000+ even when claims are unfounded. This is the single most important policy for drafting professionals.",
    includes: [
      "Design errors and omissions",
      "Missed specifications or callouts",
      "Negligent professional advice",
      "Copyright infringement defense",
      "Defense costs regardless of outcome",
    ],
    href: "/quote",
  },
  {
    icon: Building,
    title: "General Liability",
    badge: "Required by Most Clients",
    badgeColor: "bg-secondary/10 border-secondary/30 text-secondary",
    description:
      "Covers bodily injury, property damage, and personal/advertising injury arising from your business operations. Most general contractors and commercial clients require proof of GL before awarding contracts. Typically $1M per occurrence / $2M aggregate.",
    includes: [
      "Third-party bodily injury",
      "Third-party property damage",
      "Products and completed operations",
      "Personal and advertising injury",
      "Medical payments",
    ],
    href: "/quote",
  },
  {
    icon: Users,
    title: "Workers' Compensation",
    badge: "Legally Required for Employees",
    badgeColor: "bg-destructive/10 border-destructive/30 text-destructive",
    description:
      "If you have employees, workers' comp is legally required in almost every state. It covers medical expenses, rehabilitation, and lost wages when an employee is injured on the job — and protects you from costly lawsuits related to workplace injuries.",
    includes: [
      "Medical treatment costs",
      "Lost wage replacement",
      "Rehabilitation expenses",
      "Death benefits",
      "Employer liability protection",
    ],
    href: "/quote",
  },
  {
    icon: Car,
    title: "Commercial Auto",
    badge: "For Business Vehicles",
    badgeColor: "bg-primary/10 border-primary/30 text-primary",
    description:
      "Personal auto policies exclude business use. If you drive to client sites, transport equipment, or use your vehicle for any business purpose, you need commercial auto coverage. Covers owned vehicles, hired auto, and non-owned auto.",
    includes: [
      "Owned business vehicles",
      "Hired and non-owned auto",
      "Cargo and equipment in transit",
      "Liability and collision",
      "Comprehensive coverage",
    ],
    href: "/quote",
  },
  {
    icon: Wrench,
    title: "Tools & Equipment",
    badge: "Protect Your Gear",
    badgeColor: "bg-secondary/10 border-secondary/30 text-secondary",
    description:
      "High-end CAD workstations, large-format plotters, digitizing tablets, and specialized peripherals represent major investments. Tools & equipment coverage (inland marine) protects against theft, fire, accidental damage, and breakdown — at your office and on the go.",
    includes: [
      "CAD workstations and monitors",
      "Large-format plotters and printers",
      "Digitizing tablets and peripherals",
      "Licensed software (in some policies)",
      "Coverage at office and off-site",
    ],
    href: "/quote",
  },
  {
    icon: Briefcase,
    title: "Business Owner's Policy (BOP)",
    badge: "Best Value Bundle",
    badgeColor: "bg-primary/10 border-primary/30 text-primary",
    description:
      "A Business Owner's Policy bundles general liability and commercial property coverage at a lower combined rate than buying each separately. Ideal for small to mid-sized drafting firms. Often paired with E&O for comprehensive protection.",
    includes: [
      "General liability coverage",
      "Commercial property coverage",
      "Business income / interruption",
      "Equipment and contents",
      "Lower combined premium",
    ],
    href: "/quote",
  },
];

export default function CoveragePage() {
  return (
    <main>
      <Navbar />

      {/* Hero */}
      <section className="relative pt-32 pb-16 md:pt-40 md:pb-24 bg-background overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div
            className="absolute w-[500px] h-[500px] rounded-full bg-primary/6 blur-[120px]"
            style={{ top: "5%", right: "0%" }}
          />
        </div>
        <div className="relative max-w-4xl mx-auto px-4 md:px-6 text-center">
          <FadeIn>
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 border border-primary/20 rounded-full text-primary text-sm font-medium mb-6">
              Coverage Options
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-foreground leading-tight mb-6">
              Insurance Coverage Built for{" "}
              <span className="text-primary">Drafting Professionals</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-2xl mx-auto">
              From professional liability to equipment protection, we offer the
              full range of coverages your drafting business needs — packaged and
              priced for your trade.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* E&O Alert */}
      <section className="pb-12 bg-background">
        <div className="max-w-4xl mx-auto px-4 md:px-6">
          <FadeIn>
            <div className="flex items-start gap-4 bg-primary/5 border border-primary/20 rounded-xl p-6">
              <AlertTriangle className="w-5 h-5 text-primary shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-medium text-foreground mb-1">
                  E&O is not optional for drafting professionals
                </p>
                <p className="text-sm text-muted-foreground">
                  General liability does NOT cover professional errors. A single undefended E&O claim
                  can cost $50,000+ in legal fees alone. Most general contractors and architecture
                  firms now require E&O as a condition of subcontracting.
                </p>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Coverage Cards */}
      <section className="pb-24 md:pb-32 bg-background">
        <div className="max-w-6xl mx-auto px-4 md:px-6">
          <Stagger className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {coverageItems.map((item) => (
              <StaggerItem key={item.title}>
                <div className="bg-card border border-border rounded-2xl p-6 h-full flex flex-col">
                  <div className="flex items-start justify-between mb-4">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0">
                      <item.icon className="w-5 h-5 text-primary" />
                    </div>
                    <span
                      className={`text-xs font-medium px-2.5 py-1 rounded-full border ${item.badgeColor}`}
                    >
                      {item.badge}
                    </span>
                  </div>

                  <h2 className="font-heading font-bold text-foreground text-lg mb-3">
                    {item.title}
                  </h2>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-4 flex-1">
                    {item.description}
                  </p>

                  <div className="space-y-2 mb-6">
                    {item.includes.map((inc) => (
                      <div
                        key={inc}
                        className="flex items-center gap-2 text-xs text-muted-foreground"
                      >
                        <CheckCircle className="w-3.5 h-3.5 text-primary shrink-0" />
                        {inc}
                      </div>
                    ))}
                  </div>

                  <Link
                    href={item.href}
                    className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-primary text-primary-foreground rounded-lg text-sm font-semibold hover:bg-primary/90 transition-all mt-auto"
                  >
                    Get a Quote
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-16 bg-card/30 border-t border-border">
        <div className="max-w-2xl mx-auto px-4 md:px-6 text-center">
          <FadeIn>
            <h2 className="text-2xl md:text-3xl font-heading font-bold text-foreground mb-4">
              Not Sure What You Need?
            </h2>
            <p className="text-muted-foreground mb-8">
              Tell us about your business and we'll recommend the right coverage mix.
              Free quotes in 15 minutes, no obligation.
            </p>
            <Link
              href="/quote"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-all hover:shadow-lg hover:shadow-primary/20"
            >
              Get Your Free Quote
              <ArrowRight className="w-5 h-5" />
            </Link>
          </FadeIn>
        </div>
      </section>

      <Footer />
    </main>
  );
}
