"use client";
import Link from "next/link";
import { Phone, Mail, MapPin, ChevronRight } from "lucide-react";

const quickLinks = [
  { href: "/coverage", label: "Coverage" },
  { href: "/about", label: "How It Works" },
  { href: "#faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
];

export function Footer() {
  return (
    <footer className="bg-[#0a0a0a] border-t border-border">
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-16">
          {/* Brand Column */}
          <div className="space-y-4">
            <Link href="/" className="inline-block">
              <span className="text-xl md:text-2xl font-heading font-bold text-foreground">
                Drafter<span className="text-primary">Insurance</span>
                <span className="text-muted-foreground text-sm">.com</span>
              </span>
            </Link>
            <p className="text-sm text-muted-foreground leading-relaxed">
              by Contractor&apos;s Choice Agency
            </p>
            <p className="text-sm text-muted-foreground leading-relaxed max-w-xs">
              Specialized insurance for drafting professionals. Licensed in all
              50 states with 20+ years of industry expertise.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-foreground font-heading font-semibold mb-4">
              Quick Links
            </h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-primary transition-colors group"
                  >
                    <ChevronRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-foreground font-heading font-semibold mb-4">
              Contact Us
            </h3>
            <ul className="space-y-3">
              <li>
                <a
                  href="tel:8449675247"
                  className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  <Phone className="w-4 h-4 text-primary" />
                  (844) 967-5247
                </a>
              </li>
              <li>
                <a
                  href="mailto:josh@contractorschoiceagency.com"
                  className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  <Mail className="w-4 h-4 text-primary" />
                  josh@contractorschoiceagency.com
                </a>
              </li>
              <li>
                <div className="inline-flex items-center gap-2 text-sm text-muted-foreground">
                  <MapPin className="w-4 h-4 text-primary" />
                  Chandler, AZ
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-border">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-xs text-muted-foreground text-center md:text-left">
              &copy; 2026 Contractor&apos;s Choice Agency. All rights reserved.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4 text-xs text-muted-foreground">
              <span>NPN: 8608479</span>
              <span className="hidden md:inline">•</span>
              <span>Licensed in all 50 states</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
