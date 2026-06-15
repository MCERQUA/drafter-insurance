"use client";
import { useState } from "react";
import Link from "next/link";
import { Navbar } from "@/components/sections/Navbar";
import { Footer } from "@/components/sections/Footer";
import { FadeIn } from "@/components/animations/FadeIn";
import { CheckCircle, Phone } from "lucide-react";

const US_STATES = [
  "Alabama","Alaska","Arizona","Arkansas","California","Colorado","Connecticut",
  "Delaware","Florida","Georgia","Hawaii","Idaho","Illinois","Indiana","Iowa",
  "Kansas","Kentucky","Louisiana","Maine","Maryland","Massachusetts","Michigan",
  "Minnesota","Mississippi","Missouri","Montana","Nebraska","Nevada","New Hampshire",
  "New Jersey","New Mexico","New York","North Carolina","North Dakota","Ohio",
  "Oklahoma","Oregon","Pennsylvania","Rhode Island","South Carolina","South Dakota",
  "Tennessee","Texas","Utah","Vermont","Virginia","Washington","West Virginia",
  "Wisconsin","Wyoming",
];

const COVERAGE_TYPES = [
  "General Liability",
  "Professional Liability / E&O",
  "Workers' Compensation",
  "Commercial Auto",
  "Tools & Equipment",
  "Business Owner's Policy (BOP)",
];

const WEBHOOK_URL =
  "https://josh.jam-bot.com/social-api/api/leads/webhook/netlify?tenant=josh&site=drafter-insurance";

export default function QuotePage() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);

    const form = e.currentTarget;
    const data = new FormData(form);

    // Submit to Netlify
    await fetch("/", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams(data as unknown as Record<string, string>).toString(),
    }).catch(() => {});

    // Fire-and-forget webhook
    const payload: Record<string, string> = {};
    data.forEach((v, k) => { payload[k] = v.toString(); });
    fetch(WEBHOOK_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    }).catch(() => {});

    setSubmitted(true);
    setLoading(false);
  }

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-background">
        {/* Hero */}
        <section className="pt-24 pb-12 md:pt-32 md:pb-16 bg-card/30">
          <div className="max-w-7xl mx-auto px-4 md:px-6 text-center">
            <FadeIn>
              <span className="inline-block px-3 py-1 bg-primary/10 text-primary text-sm font-medium rounded-full mb-4">
                Free Quote — 15 Minutes
              </span>
              <h1 className="text-3xl md:text-5xl font-heading font-bold text-foreground mb-4">
                Get Your Free Drafter Insurance Quote
              </h1>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Fill out the form below and a licensed specialist will contact you
                within 15 minutes with a customized quote.
              </p>
            </FadeIn>
          </div>
        </section>

        {/* Form Section */}
        <section className="py-16 md:py-24">
          <div className="max-w-3xl mx-auto px-4 md:px-6">
            {submitted ? (
              <FadeIn>
                <div className="bg-card border border-border rounded-2xl p-10 text-center">
                  <CheckCircle className="w-16 h-16 text-primary mx-auto mb-6" />
                  <h2 className="text-2xl md:text-3xl font-heading font-bold text-foreground mb-3">
                    Quote Request Received!
                  </h2>
                  <p className="text-muted-foreground mb-8 max-w-md mx-auto">
                    Thank you for reaching out. A licensed specialist will contact you
                    within 15 minutes with your personalized coverage options.
                  </p>
                  <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                    <a
                      href="tel:8449675247"
                      className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-all"
                    >
                      <Phone className="w-4 h-4" />
                      Call (844) 967-5247
                    </a>
                    <Link
                      href="/"
                      className="inline-flex items-center gap-2 px-6 py-3 border border-border text-foreground rounded-lg font-semibold hover:bg-muted transition-all"
                    >
                      Back to Home
                    </Link>
                  </div>
                </div>
              </FadeIn>
            ) : (
              <FadeIn>
                <div className="bg-card border border-border rounded-2xl p-6 md:p-10">
                  <form
                    name="quote"
                    data-netlify="true"
                    data-netlify-honeypot="bot-field"
                    onSubmit={handleSubmit}
                    className="space-y-6"
                  >
                    <input type="hidden" name="form-name" value="quote" />
                    <input type="text" name="bot-field" className="hidden" />

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {/* Name */}
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-2">
                          Full Name <span className="text-primary">*</span>
                        </label>
                        <input
                          type="text"
                          name="name"
                          required
                          placeholder="Jane Smith"
                          className="w-full px-4 py-3 bg-background border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-colors"
                        />
                      </div>

                      {/* Business Name */}
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-2">
                          Business Name <span className="text-primary">*</span>
                        </label>
                        <input
                          type="text"
                          name="business-name"
                          required
                          placeholder="Smith Drafting LLC"
                          className="w-full px-4 py-3 bg-background border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-colors"
                        />
                      </div>

                      {/* Email */}
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-2">
                          Email Address <span className="text-primary">*</span>
                        </label>
                        <input
                          type="email"
                          name="email"
                          required
                          placeholder="jane@smithdrafting.com"
                          className="w-full px-4 py-3 bg-background border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-colors"
                        />
                      </div>

                      {/* Phone */}
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-2">
                          Phone Number <span className="text-primary">*</span>
                        </label>
                        <input
                          type="tel"
                          name="phone"
                          required
                          placeholder="(555) 123-4567"
                          className="w-full px-4 py-3 bg-background border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-colors"
                        />
                      </div>

                      {/* State */}
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-2">
                          State <span className="text-primary">*</span>
                        </label>
                        <select
                          name="state"
                          required
                          className="w-full px-4 py-3 bg-background border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-colors"
                        >
                          <option value="">Select your state</option>
                          {US_STATES.map((state) => (
                            <option key={state} value={state}>
                              {state}
                            </option>
                          ))}
                        </select>
                      </div>

                      {/* Coverage Type */}
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-2">
                          Coverage Type <span className="text-primary">*</span>
                        </label>
                        <select
                          name="coverage-type"
                          required
                          className="w-full px-4 py-3 bg-background border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-colors"
                        >
                          <option value="">Select coverage type</option>
                          {COVERAGE_TYPES.map((type) => (
                            <option key={type} value={type}>
                              {type}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    {/* Message */}
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Additional Information
                      </label>
                      <textarea
                        name="message"
                        rows={4}
                        placeholder="Tell us about your business, number of employees, annual revenue, or any specific coverage needs..."
                        className="w-full px-4 py-3 bg-background border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-colors resize-none"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full px-8 py-4 bg-primary text-primary-foreground rounded-lg font-semibold text-lg hover:bg-primary/90 transition-all hover:shadow-lg hover:shadow-primary/20 disabled:opacity-60 disabled:cursor-not-allowed"
                    >
                      {loading ? "Submitting..." : "Get My Free Quote"}
                    </button>

                    <p className="text-xs text-muted-foreground text-center">
                      By submitting, you agree to be contacted by a licensed insurance
                      specialist. No spam — ever.
                    </p>
                  </form>
                </div>
              </FadeIn>
            )}

            {/* Trust indicators */}
            <div className="mt-10 grid grid-cols-3 gap-4 text-center">
              {[
                { label: "Quote in 15 min", sub: "Guaranteed" },
                { label: "2-hr Claims", sub: "Response Time" },
                { label: "All 50 States", sub: "Licensed" },
              ].map((item) => (
                <div key={item.label} className="bg-card/50 border border-border rounded-xl p-4">
                  <p className="text-foreground font-semibold text-sm">{item.label}</p>
                  <p className="text-muted-foreground text-xs mt-1">{item.sub}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
