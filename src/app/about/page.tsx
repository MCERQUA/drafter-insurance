import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/sections/Navbar";
import { Footer } from "@/components/sections/Footer";
import { FadeIn } from "@/components/animations/FadeIn";
import { CheckCircle, Award, MapPin, Clock, Users, Shield } from "lucide-react";

export const metadata: Metadata = {
  title: "About Us | Contractor's Choice Agency",
  description:
    "Founded by Josh Cotner — a former contractor with 20+ years of experience. We specialize in insurance for drafting professionals and contractor trades, licensed in all 50 states.",
};

const stats = [
  { value: "20+", label: "Years in Business" },
  { value: "50", label: "States Licensed" },
  { value: "15 min", label: "Quote Turnaround" },
  { value: "2 hr", label: "Claims Response" },
];

const differentiators = [
  {
    icon: Shield,
    title: "No Broker Markups",
    body: "We work directly with A-rated carriers so you get competitive rates without the middleman premium stacking.",
  },
  {
    icon: Award,
    title: "A-Rated Carriers Only",
    body: "Every policy we place is backed by financially strong, AM Best A-rated insurance companies — your claims will be paid.",
  },
  {
    icon: Clock,
    title: "Same-Day COI",
    body: "Need a Certificate of Insurance fast? We issue same-day COIs so you never lose a job waiting on paperwork.",
  },
  {
    icon: Users,
    title: "Understands the Industry",
    body: "Our founder was a contractor before becoming an insurance specialist. We speak your language and know your real risks.",
  },
];

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-background">
        {/* Hero */}
        <section className="pt-24 pb-16 md:pt-32 md:pb-24 bg-card/30">
          <div className="max-w-7xl mx-auto px-4 md:px-6">
            <FadeIn>
              <span className="inline-block px-3 py-1 bg-primary/10 text-primary text-sm font-medium rounded-full mb-4">
                Our Story
              </span>
              <h1 className="text-3xl md:text-5xl font-heading font-bold text-foreground mb-6 max-w-3xl">
                About Contractor&apos;s Choice Agency
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground max-w-2xl leading-relaxed">
                We specialize in protecting drafting professionals and contractor trades
                — because we&apos;ve lived the work ourselves. Real industry knowledge
                means better coverage at better prices.
              </p>
            </FadeIn>
          </div>
        </section>

        {/* Who We Are */}
        <section className="py-24 md:py-32">
          <div className="max-w-7xl mx-auto px-4 md:px-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <FadeIn>
                <span className="inline-block px-3 py-1 bg-primary/10 text-primary text-sm font-medium rounded-full mb-4">
                  Who We Are
                </span>
                <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-6">
                  Built by a Contractor, for Contractors
                </h2>
                <div className="space-y-4 text-muted-foreground leading-relaxed">
                  <p>
                    Contractor&apos;s Choice Agency was founded in 2005 by Josh Cotner —
                    a former contractor who recognized a critical gap in the market.
                    Generic insurance agents didn&apos;t understand the unique risks that
                    drafters, CAD professionals, and contractor trades face every day.
                  </p>
                  <p>
                    With over 20 years of combined contracting and insurance experience,
                    Josh built an agency that speaks the language of the trades. We know
                    that a missed specification in a drawing can trigger a six-figure
                    E&amp;O claim. We know that a single piece of stolen CAD equipment
                    can shut down a firm. And we know how to protect against both.
                  </p>
                  <p>
                    Today, Contractor&apos;s Choice Agency is licensed in all 50 states
                    and has helped thousands of drafting professionals and contractor
                    businesses secure the right coverage at the right price — without
                    the runaround.
                  </p>
                </div>
                <div className="mt-8 flex flex-wrap gap-3">
                  {[
                    "Licensed All 50 States",
                    "Founded 2005",
                    "NPN: 8608479",
                    "A-Rated Carriers",
                  ].map((badge) => (
                    <span
                      key={badge}
                      className="px-3 py-1.5 bg-card border border-border rounded-lg text-sm text-muted-foreground"
                    >
                      {badge}
                    </span>
                  ))}
                </div>
              </FadeIn>

              <FadeIn delay={0.15} direction="left">
                <div className="bg-card border border-border rounded-2xl p-8 space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                      <Users className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-heading font-semibold text-foreground mb-1">
                        Josh Cotner — Founder
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        Former contractor turned licensed insurance specialist. Josh
                        brings firsthand trade experience to every policy conversation,
                        ensuring drafters get coverage that actually fits their business.
                      </p>
                    </div>
                  </div>
                  <div className="border-t border-border pt-6 space-y-3">
                    <div className="flex items-center gap-3 text-sm text-muted-foreground">
                      <MapPin className="w-4 h-4 text-primary shrink-0" />
                      12220 E Riggs Road Suite #105, Chandler, AZ 85249
                    </div>
                    <div className="flex items-center gap-3 text-sm text-muted-foreground">
                      <Clock className="w-4 h-4 text-primary shrink-0" />
                      Mon–Fri 8am–6pm MST | 24/7 Claims Reporting
                    </div>
                  </div>
                </div>
              </FadeIn>
            </div>
          </div>
        </section>

        {/* Stats */}
        <section className="py-16 md:py-20 bg-card/30">
          <div className="max-w-7xl mx-auto px-4 md:px-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
              {stats.map((stat, i) => (
                <FadeIn key={stat.label} delay={i * 0.1}>
                  <div className="text-center">
                    <p className="text-4xl md:text-5xl font-heading font-bold text-primary mb-2">
                      {stat.value}
                    </p>
                    <p className="text-sm text-muted-foreground">{stat.label}</p>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="py-24 md:py-32">
          <div className="max-w-7xl mx-auto px-4 md:px-6">
            <FadeIn>
              <div className="text-center mb-12">
                <span className="inline-block px-3 py-1 bg-primary/10 text-primary text-sm font-medium rounded-full mb-4">
                  Why Choose Us
                </span>
                <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-4">
                  The Contractor&apos;s Choice Difference
                </h2>
                <p className="text-muted-foreground max-w-xl mx-auto">
                  We do things differently — because drafters deserve better than
                  a generic policy from an agent who has never held a pencil or
                  touched a CAD workstation.
                </p>
              </div>
            </FadeIn>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {differentiators.map((item, i) => (
                <FadeIn key={item.title} delay={i * 0.1}>
                  <div className="bg-card border border-border rounded-xl p-6 flex gap-5">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                      <item.icon className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-heading font-semibold text-foreground mb-2">
                        {item.title}
                      </h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {item.body}
                      </p>
                    </div>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-24 md:py-32 bg-card/30">
          <div className="max-w-3xl mx-auto px-4 md:px-6 text-center">
            <FadeIn>
              <CheckCircle className="w-12 h-12 text-primary mx-auto mb-6" />
              <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-4">
                Ready to Protect Your Drafting Business?
              </h2>
              <p className="text-muted-foreground mb-8 max-w-lg mx-auto">
                Get a free, no-obligation quote in 15 minutes. Our specialists
                understand your industry and will find the right coverage at the
                right price.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link
                  href="/quote"
                  className="px-8 py-4 bg-primary text-primary-foreground rounded-lg font-semibold text-lg hover:bg-primary/90 transition-all hover:shadow-lg hover:shadow-primary/20"
                >
                  Get Your Free Quote
                </Link>
                <a
                  href="tel:8449675247"
                  className="px-8 py-4 border border-border text-foreground rounded-lg font-semibold text-lg hover:bg-muted transition-all"
                >
                  Call (844) 967-5247
                </a>
              </div>
            </FadeIn>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
