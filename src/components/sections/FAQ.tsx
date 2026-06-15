"use client";
import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { FadeIn } from "@/components/animations/FadeIn";

const faqs = [
  {
    question: "What types of insurance do drafting professionals need?",
    answer:
      "Most drafters need at least professional liability (errors & omissions) insurance and general liability insurance. If you have employees, workers' compensation is legally required in most states. If you store client files digitally, cyber liability coverage is increasingly important. For firms with physical offices and expensive CAD equipment, a Business Owner's Policy (BOP) that bundles property and liability is often the most cost-effective option. We'll help you determine exactly which coverages your specific drafting business requires.",
  },
  {
    question: "Do drafters need professional liability insurance?",
    answer:
      "Yes. Professional liability insurance — also called errors and omissions (E&O) insurance — is the single most important coverage for drafting professionals. If a client alleges that your drawings, plans, or specifications contained errors that caused them financial loss, this policy covers your legal defense costs, settlements, and judgments. Even if the claim is unfounded, defense costs alone can run $10,000-$50,000. Without E&O coverage, you'd pay those costs out of pocket. Most general contractors and architecture firms require their drafting subcontractors to carry professional liability as a condition of working together.",
  },
  {
    question: "How much does drafter insurance cost?",
    answer:
      "Professional liability insurance for drafters typically ranges from $500 to $2,500 per year, depending on your annual revenue, the type of drafting work you do, your claims history, and your coverage limits. General liability is usually $400-$1,200 per year. A Business Owner's Policy (BOP) that bundles general liability with property coverage starts around $600-$1,500 per year. Freelance drafters with no employees and low revenue often pay at the lower end of these ranges. We shop multiple A-rated carriers to find you the best rate — get your free quote in 15 minutes.",
  },
  {
    question: "What does drafter insurance cover?",
    answer:
      "Drafter insurance typically covers several areas: Professional liability protects against claims of errors or omissions in your drafting work. General liability covers third-party bodily injury and property damage. Cyber liability protects against data breaches and loss of client files. Property coverage protects your CAD workstations, plotters, and office space. Workers' compensation covers employee injuries. Tools & equipment coverage protects specialized gear like large-format plotters and high-end CAD workstations. The exact coverage you need depends on your business size, work type, and client requirements.",
  },
  {
    question: "Does general liability cover drafting errors?",
    answer:
      "No. General liability insurance covers bodily injury, property damage, and personal/advertising injury — it does NOT cover professional errors or omissions. If a client claims your CAD drawings contained mistakes that caused construction delays or cost overruns, general liability will not respond. You need professional liability (E&O) insurance specifically for this type of claim. This is a common misunderstanding that leaves many drafters exposed. We strongly recommend both coverages for comprehensive protection.",
  },
  {
    question:
      "What's the difference between E&O and general liability for drafters?",
    answer:
      "E&O (errors and omissions) insurance, also called professional liability, covers claims related to your professional work — mistakes in drawings, missed specifications, negligent design advice. General liability covers physical risks — someone slipping in your office, property damage at a client site, or advertising disputes. Most drafting professionals need both. E&O protects against your biggest risk (professional mistakes), while general liability covers the everyday physical risks of running a business. Together, they form the foundation of a solid insurance package.",
  },
  {
    question: "How quickly can I get proof of insurance?",
    answer:
      "With Contractor's Choice Agency, you can receive your certificate of insurance (COI) the same day you purchase your policy. We understand that drafters often need proof of insurance quickly to bid on contracts or start projects. Our 15-minute quote turnaround and same-day COI issuance mean you can go from first call to fully covered in hours, not days. For rush situations, call us directly at (844) 967-5247.",
  },
  {
    question: "Do freelance drafters need insurance?",
    answer:
      "Yes, and increasingly clients require it. Even as a solo freelance drafter, you face professional liability risk — a client can claim your drawings contained errors regardless of your company size. Many general contractors, architecture firms, and engineering companies now require all subcontractors including freelance drafters to carry minimum insurance limits before they'll award contracts. Without coverage, you're personally liable for any claims, which could mean paying tens of thousands in legal fees and settlements out of your own pocket.",
  },
  {
    question: "Can I get drafter insurance with a prior claim?",
    answer:
      "In most cases, yes. While a prior claim may affect your premium, it doesn't automatically disqualify you from obtaining coverage. We work with multiple A-rated carriers, some of whom specialize in writing policies for businesses with claims history. Be upfront about any prior claims when requesting your quote — it helps us find the carrier best suited to your situation. Contact us at (844) 967-5247 to discuss your specific circumstances.",
  },
  {
    question: "What limits do drafters need for professional liability?",
    answer:
      "Most drafting professionals carry professional liability limits of $1 million per claim / $1 million aggregate. However, your ideal limits depend on several factors: the size and value of projects you work on, whether you work directly for owners or as a subcontractor, and any client-specific requirements. Some large commercial projects may require $2 million or higher limits. We recommend starting with $1M/$1M and adjusting based on your specific project pipeline and client requirements.",
  },
];

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="py-24 md:py-32 bg-card/30">
      <div className="max-w-3xl mx-auto px-4 md:px-6">
        <FadeIn className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-heading font-bold text-foreground mb-4">
            Frequently Asked Questions About Drafter Insurance
          </h2>
          <p className="text-lg text-muted-foreground">
            Answers to the most common questions drafting professionals ask
            about their insurance coverage.
          </p>
        </FadeIn>

        <FadeIn delay={0.2}>
          <div className="space-y-3">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="border border-border rounded-xl overflow-hidden bg-card"
              >
                <button
                  onClick={() =>
                    setOpenIndex(openIndex === index ? null : index)
                  }
                  className="w-full flex items-center justify-between p-5 md:p-6 text-left cursor-pointer"
                >
                  <span className="text-foreground font-medium pr-4 text-sm md:text-base">
                    {faq.question}
                  </span>
                  <motion.span
                    animate={{ rotate: openIndex === index ? 180 : 0 }}
                    transition={{ duration: 0.2 }}
                    className="shrink-0"
                  >
                    <ChevronDown className="w-5 h-5 text-muted-foreground" />
                  </motion.span>
                </button>
                <AnimatePresence initial={false}>
                  {openIndex === index && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                      className="overflow-hidden"
                    >
                      <div className="px-5 md:px-6 pb-5 md:pb-6 text-muted-foreground text-sm leading-relaxed border-t border-border pt-4">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
