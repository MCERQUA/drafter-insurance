export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  category: string;
  readTime: string;
  body: string;
}

export const posts: BlogPost[] = [
  {
    slug: 'drafter-insurance-complete-guide',
    title: 'The Complete Guide to Drafter Insurance in 2026',
    excerpt: 'Everything drafting professionals need to know about protecting their business — from E&O to general liability and beyond.',
    date: '2026-01-15',
    category: 'Insurance Basics',
    readTime: '8 min read',
    body: `Whether you're a freelance CAD drafter, a small drafting firm, or an in-house professional working on contract, the question isn't whether you need insurance — it's which coverages you need and how much.

Professional liability insurance (also called errors and omissions, or E&O) is the cornerstone of any drafter's coverage. It protects you when a client claims that your drawings, plans, or specifications contained errors that caused them financial harm. Defense costs alone can run $10,000–$50,000 even when the claim is without merit. E&O covers those costs.

General liability insurance covers the physical side of running a business: someone slipping in your office, property damage at a client site, or advertising injury claims. Most clients and general contractors require proof of GL before they'll award a contract.

For drafters with employees, workers' compensation is legally required in most states. It covers medical expenses and lost wages when an employee is injured on the job. Even in states where it's not required, it's a smart protection against costly lawsuits.

Tools and equipment coverage protects your CAD workstations, large-format plotters, digitizers, and specialized peripherals. These can represent $10,000–$50,000 in assets — assets that a standard homeowner's or renter's policy won't cover for business use.

Finally, a Business Owner's Policy (BOP) bundles general liability and property coverage at a lower combined rate than buying each separately. It's ideal for small drafting firms that want comprehensive protection without managing multiple policies.

The right mix depends on your situation. Solo freelancers typically need E&O and GL at minimum. Firms with employees add workers' comp. Anyone with significant equipment investment should look at tools coverage or a BOP. Contractors Choice Agency will walk you through exactly what you need — and what you don't.`,
  },
  {
    slug: 'eo-insurance-for-drafters',
    title: "Why E&O Insurance is Non-Negotiable for Drafting Professionals",
    excerpt: "A single design error claim can cost tens of thousands. Here's why every drafter — freelance or firm — needs errors and omissions coverage.",
    date: '2026-02-01',
    category: 'Professional Liability',
    readTime: '6 min read',
    body: `Errors and omissions insurance — commonly called E&O or professional liability insurance — is the single most important coverage a drafting professional can carry. Here's why it's non-negotiable.

Drafters produce the technical foundation that construction, manufacturing, and engineering projects are built on. A misplaced dimension, an incorrect material callout, or a missed specification can trigger a cascade of costs: construction rework, project delays, material waste, and in some cases structural failures. When that happens, someone is going to look for who's responsible — and if your drawings were involved, you'll be on that list.

The claim doesn't have to be valid to cost you money. Defense costs for a professional liability claim — attorney fees, expert witnesses, court costs — regularly run $15,000 to $75,000, and that's before any settlement or judgment. E&O insurance covers those costs, and covers settlements or judgments up to your policy limits.

For freelance drafters, the exposure is particularly acute. As a solo operator, you have no corporate shield. Claims go directly against you personally if you're uninsured. A single significant claim can wipe out years of savings.

For drafting firms, E&O is increasingly a prerequisite for winning commercial work. General contractors, architecture firms, and engineering companies now routinely require their subcontractors and vendors to carry minimum E&O limits — often $1 million — as a condition of contract. Without it, you can't bid.

The good news: E&O insurance for drafters is more affordable than most people expect. Annual premiums for solo drafters with under $100K in revenue typically range from $500 to $1,500 per year. For that cost, you get the peace of mind to take on any project without worrying that one claimed mistake will end your career.`,
  },
  {
    slug: 'cad-equipment-coverage',
    title: 'Protecting Your CAD Equipment: Tools & Equipment Insurance for Drafters',
    excerpt: 'High-end CAD workstations and plotters represent tens of thousands of dollars. Learn how tools & equipment coverage keeps your business running after a loss.',
    date: '2026-03-10',
    category: 'Equipment Coverage',
    readTime: '5 min read',
    body: `A modern professional drafting setup isn't cheap. A high-performance CAD workstation runs $3,000–$8,000. A large-format plotter can cost $2,000–$15,000. Add a digitizing tablet, dual monitors, specialized peripherals, and licensed software, and a solo drafter's equipment investment can easily reach $20,000–$50,000. For a drafting firm, multiply that by the number of workstations.

What happens if a fire, flood, theft, or equipment failure takes out that investment overnight? Without the right insurance coverage, you're paying to rebuild out of pocket — and you're offline while you do it, unable to serve clients or generate revenue.

Standard homeowner's or renter's insurance policies do not cover business equipment for business use. Even if you work from home, your home policy will typically exclude equipment used to earn income. You need a commercial coverage solution.

Tools and equipment insurance — sometimes called inland marine or equipment floater coverage — covers your drafting gear against theft, fire, accidental damage, and in some policies, equipment breakdown. Coverage typically applies both at your office and when equipment is in transit or at a job site.

A Business Owner's Policy (BOP) is often the most cost-effective way for small drafting firms to cover their equipment. A BOP bundles general liability coverage with property insurance at a combined rate lower than buying each separately.

Talk to Contractors Choice Agency about the right coverage for your specific equipment inventory. We'll make sure your workstations, plotters, and peripherals are fully protected.`,
  },
  {
    slug: 'state-licensing-insurance-requirements',
    title: 'State Licensing & Insurance Requirements for Drafting Contractors',
    excerpt: 'A state-by-state overview of what drafters and drafting businesses need to carry to stay compliant and win commercial bids.',
    date: '2026-04-05',
    category: 'Compliance',
    readTime: '7 min read',
    body: `Insurance requirements for drafting professionals vary significantly by state, by the type of work performed, and by the clients and contractors you work with. Here's what you need to know to stay compliant and competitive.

At the state level, most jurisdictions don't require drafters to hold a specific drafting license (unlike architects or engineers, who are licensed professionals). However, if your work falls under the definition of "architectural" or "engineering" services in your state, you may be practicing in a regulated area — and the insurance requirements that apply to those professions can apply to you as well.

Workers' compensation requirements are clearer: if you have employees, virtually every state requires you to carry workers' comp. Texas is the notable exception, where it remains elective for most private employers. But in California, New York, Florida, and 46 other states, workers' comp is mandatory the moment you hire your first employee.

General liability requirements at the state level are less common for drafters specifically, but client contract requirements are another matter entirely. Large general contractors, architecture firms, and real estate developers routinely require subcontractors — including drafters — to carry minimum GL limits of $1 million per occurrence / $2 million aggregate.

Professional liability (E&O) requirements are increasingly common in commercial contracts. Many clients who would never have thought to ask for E&O five years ago now require it as a standard contract term. If you want to bid on federal government work, E&O may be a contractual requirement.

To stay compliant: know your state's workers' comp requirements, review client contracts carefully before signing, and carry at minimum E&O and general liability at $1 million limits. Contractors Choice Agency is licensed in all 50 states and can issue same-day certificates of insurance when you need to document your coverage for a contract.`,
  },
];

export function getPostBySlug(slug: string): BlogPost | undefined {
  return posts.find((p) => p.slug === slug);
}
