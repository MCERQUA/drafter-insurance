import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us | Drafter Insurance",
  description:
    "Contact Contractor's Choice Agency for drafter insurance. Call (844) 967-5247 or send a message. Located in Chandler, AZ. Licensed in all 50 states.",
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
