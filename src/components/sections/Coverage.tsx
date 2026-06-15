"use client";
import Link from "next/link";
import {
  Shield,
  Building,
  Briefcase,
  Lock,
  Users,
  Wrench,
  ArrowRight,
} from "lucide-react";
import { FadeIn } from "@/components/animations/FadeIn";
import { Stagger, StaggerItem } from "@/components/animations/Stagger";

const coverageItems = [
  {
    icon: Shield,
    title: "Professional Liability (E&O)",
    description:
      "Protection against claims of errors, omissions, or negligence in your drafting work. If a client alleges your drawings caused financial loss, this coverage defends you and pays settlements.",
    href: "/coverage#professional-liability",
  },
  {
    icon: Building,
    title: "General Liability",
    description:
      "Covers bodily injury, property damage, and personal/advertising injury. Essential protection if clients visit your office or you visit job sites.",
    href: "/coverage#general-liability",
  },
  {
    icon: Briefcase,
    title: "Business Owner's Policy (BOP)",
    description:
      "Bundled property and liability coverage at a lower combined rate. Ideal for small drafting firms that need comprehensive protection without managing multiple policies.",
    href: "/coverage#bop",
  },
  {
    icon: Lock,
    title: "Cyber Liability",
    description:
      "Protection for data breaches, ransomware attacks, and loss of client CAD files. If you store digital plans or client data, this coverage is critical.",
    href: "/coverage#cyber",
  },
  {
    icon: Users,
    title: "Workers' Compensation",
    description:
      "Required coverage if you have employees. Pays medical expenses and lost wages if a team member is injured on the job.",
    href: "/coverage#workers-comp",
  },
  {
    icon: Wrench,
    title: "Tools & Equipment",
    description:
      "Coverage for your CAD workstations, plotters, specialized software, and other professional equipment against theft, damage, or loss.",
    href: "/coverage#tools",
  },
];

export function Coverage() {
  return (
    <section className="py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <FadeIn className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-heading font-bold text-foreground mb-4">
            Comprehensive Coverage for Every Type of Drafter
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Whether you&apos;re a freelance CAD operator or run a multi-person drafting
            firm, we build insurance packages that fit your exact needs.
          </p>
        </FadeIn>

        <Stagger
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8"
          staggerDelay={0.1}
        >
          {coverageItems.map((item) => (
            <StaggerItem key={item.title}>
              <Link href={item.href}>
                <div className="group h-full p-6 md:p-8 bg-card rounded-xl border border-border hover:border-primary/30 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl hover:shadow-primary/5 cursor-pointer">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-5 group-hover:bg-primary/20 transition-colors">
                    <item.icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-xl font-heading font-semibold text-foreground mb-3">
                    {item.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                    {item.description}
                  </p>
                  <span className="inline-flex items-center gap-1 text-primary text-sm font-medium group-hover:gap-2 transition-all">
                    Learn More
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </div>
              </Link>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
