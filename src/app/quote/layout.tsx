import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Get a Free Drafter Insurance Quote",
  description:
    "Request a free drafter insurance quote. Coverage for professional liability, E&O, general liability, workers' comp, and more. Response in 15 minutes.",
};

export default function QuoteLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
