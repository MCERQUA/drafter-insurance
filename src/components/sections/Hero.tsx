"use client";
import Link from "next/link";
import { Phone, ArrowRight, PenTool, Ruler } from "lucide-react";
import { motion } from "motion/react";

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background gradient orbs */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          className="absolute w-[500px] h-[500px] rounded-full bg-primary/8 blur-[120px]"
          animate={{
            x: [0, 30, -20, 0],
            y: [0, -40, 20, 0],
            scale: [1, 1.1, 0.9, 1],
          }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
          style={{ top: "10%", left: "10%" }}
        />
        <motion.div
          className="absolute w-[400px] h-[400px] rounded-full bg-secondary/6 blur-[100px]"
          animate={{
            x: [0, -25, 35, 0],
            y: [0, 30, -25, 0],
          }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
          style={{ bottom: "20%", right: "10%" }}
        />
      </div>

      {/* Grid pattern overlay */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(hsl(var(--foreground)) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--foreground)) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 md:px-6 pt-24 pb-16 md:pt-32 md:pb-24 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div className="space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, type: "spring", damping: 25, stiffness: 120 }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 border border-primary/20 rounded-full text-primary text-sm font-medium mb-6">
                <PenTool className="w-4 h-4" />
                Insurance Built for Drafting Professionals
              </div>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1, type: "spring", damping: 25, stiffness: 120 }}
              className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-foreground leading-tight"
            >
              Specialized Insurance for{" "}
              <span className="text-gradient">Drafting Professionals</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2, type: "spring", damping: 25, stiffness: 120 }}
              className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-xl"
            >
              Protect your drafting business with coverage designed for the risks
              you actually face. From professional liability to cyber protection,
              we shop A-rated carriers nationwide to find you the right policy at
              the right price.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.35, type: "spring", damping: 25, stiffness: 120 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-primary text-primary-foreground rounded-lg font-semibold text-lg hover:bg-primary/90 transition-all hover:shadow-lg hover:shadow-primary/20 cursor-pointer"
              >
                Get Your Free Quote
                <ArrowRight className="w-5 h-5" />
              </Link>
              <a
                href="tel:8449675247"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 border border-border text-foreground rounded-lg font-semibold text-lg hover:bg-muted transition-all cursor-pointer"
              >
                <Phone className="w-5 h-5" />
                (844) 967-5247
              </a>
            </motion.div>
          </div>

          {/* Decorative Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3, type: "spring", damping: 25, stiffness: 100 }}
            className="hidden lg:flex items-center justify-center relative"
          >
            <div className="relative w-full max-w-md aspect-square">
              {/* Blueprint-style decorative element */}
              <div className="absolute inset-0 rounded-2xl border border-primary/20 bg-card/50 backdrop-blur-sm overflow-hidden">
                {/* Grid lines */}
                <div
                  className="absolute inset-0 opacity-10"
                  style={{
                    backgroundImage:
                      "linear-gradient(hsl(38 92% 50%) 1px, transparent 1px), linear-gradient(90deg, hsl(38 92% 50%) 1px, transparent 1px)",
                    backgroundSize: "40px 40px",
                  }}
                />
                {/* Central icon */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center space-y-4">
                    <Ruler className="w-20 h-20 text-primary/40 mx-auto" />
                    <div className="text-primary/30 text-sm font-mono">
                      // PROFESSIONAL COVERAGE
                    </div>
                    <div className="text-primary/30 text-sm font-mono">
                      // ALL 50 STATES
                    </div>
                    <div className="text-primary/30 text-sm font-mono">
                      // 15-MIN QUOTES
                    </div>
                  </div>
                </div>
                {/* Corner markers */}
                <div className="absolute top-4 left-4 w-8 h-8 border-t-2 border-l-2 border-primary/40" />
                <div className="absolute top-4 right-4 w-8 h-8 border-t-2 border-r-2 border-primary/40" />
                <div className="absolute bottom-4 left-4 w-8 h-8 border-b-2 border-l-2 border-primary/40" />
                <div className="absolute bottom-4 right-4 w-8 h-8 border-b-2 border-r-2 border-primary/40" />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
