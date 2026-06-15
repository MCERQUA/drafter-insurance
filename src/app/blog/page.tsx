import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/sections/Navbar";
import { Footer } from "@/components/sections/Footer";
import { FadeIn } from "@/components/animations/FadeIn";
import { Stagger, StaggerItem } from "@/components/animations/Stagger";
import { posts } from "@/lib/posts";
import { ArrowRight, Clock, Calendar } from "lucide-react";

export const metadata: Metadata = {
  title: "Blog | Drafter Insurance Resources",
  description:
    "Insurance guides, tips, and resources for drafting professionals. Learn about E&O coverage, equipment protection, state requirements, and more.",
};

export default function BlogPage() {
  return (
    <main>
      <Navbar />

      <section className="pt-32 pb-16 md:pt-40 md:pb-20 bg-background">
        <div className="max-w-4xl mx-auto px-4 md:px-6 text-center">
          <FadeIn>
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 border border-primary/20 rounded-full text-primary text-sm font-medium mb-6">
              Resources & Guides
            </div>
            <h1 className="text-4xl md:text-5xl font-heading font-bold text-foreground mb-4">
              Drafter Insurance Blog
            </h1>
            <p className="text-lg text-muted-foreground max-w-xl mx-auto">
              Practical guides and expert advice to help drafting professionals make informed
              decisions about their insurance coverage.
            </p>
          </FadeIn>
        </div>
      </section>

      <section className="pb-24 md:pb-32 bg-background">
        <div className="max-w-4xl mx-auto px-4 md:px-6">
          <Stagger className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {posts.map((post) => (
              <StaggerItem key={post.slug}>
                <Link href={`/blog/${post.slug}`} className="block group">
                  <article className="bg-card border border-border rounded-2xl p-6 h-full hover:border-primary/40 transition-all hover:shadow-lg hover:shadow-primary/5 flex flex-col">
                    <div className="flex items-center gap-3 mb-4">
                      <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary">
                        {post.category}
                      </span>
                    </div>

                    <h2 className="font-heading font-bold text-foreground text-lg leading-snug mb-3 group-hover:text-primary transition-colors flex-1">
                      {post.title}
                    </h2>

                    <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                      {post.excerpt}
                    </p>

                    <div className="flex items-center justify-between mt-auto pt-4 border-t border-border">
                      <div className="flex items-center gap-4 text-xs text-muted-foreground">
                        <span className="flex items-center gap-1.5">
                          <Calendar className="w-3.5 h-3.5" />
                          {new Date(post.date).toLocaleDateString("en-US", {
                            month: "short",
                            day: "numeric",
                            year: "numeric",
                          })}
                        </span>
                        <span className="flex items-center gap-1.5">
                          <Clock className="w-3.5 h-3.5" />
                          {post.readTime}
                        </span>
                      </div>
                      <span className="text-xs text-primary font-medium flex items-center gap-1 group-hover:gap-2 transition-all">
                        Read more <ArrowRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </article>
                </Link>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <Footer />
    </main>
  );
}
