import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Navbar } from "@/components/sections/Navbar";
import { Footer } from "@/components/sections/Footer";
import { FadeIn } from "@/components/animations/FadeIn";
import { posts, getPostBySlug } from "@/lib/posts";
import { ArrowLeft, Calendar, Clock, ArrowRight } from "lucide-react";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.excerpt,
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  const schema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    author: {
      "@type": "Person",
      name: "Josh Cotner",
    },
    publisher: {
      "@id": "https://drafterinsurance.com/#organization",
    },
    url: `https://drafterinsurance.com/blog/${post.slug}`,
  };

  const paragraphs = post.body.trim().split(/\n\n+/);

  return (
    <main>
      <Navbar />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      {/* Article Header */}
      <section className="relative pt-32 pb-12 md:pt-40 md:pb-16 bg-background overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div
            className="absolute w-[400px] h-[400px] rounded-full bg-primary/5 blur-[100px]"
            style={{ top: "0%", right: "10%" }}
          />
        </div>
        <div className="relative max-w-3xl mx-auto px-4 md:px-6">
          <FadeIn>
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-8"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Blog
            </Link>

            <div className="flex items-center gap-3 mb-4">
              <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary">
                {post.category}
              </span>
            </div>

            <h1 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-foreground leading-tight mb-6">
              {post.title}
            </h1>

            <div className="flex items-center gap-6 text-sm text-muted-foreground pb-8 border-b border-border">
              <span className="flex items-center gap-1.5">
                <Calendar className="w-4 h-4" />
                {new Date(post.date).toLocaleDateString("en-US", {
                  month: "long",
                  day: "numeric",
                  year: "numeric",
                })}
              </span>
              <span className="flex items-center gap-1.5">
                <Clock className="w-4 h-4" />
                {post.readTime}
              </span>
              <span>By Josh Cotner</span>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Article Body */}
      <section className="pb-16 bg-background">
        <div className="max-w-3xl mx-auto px-4 md:px-6">
          <FadeIn delay={0.1}>
            <div className="prose prose-invert prose-lg max-w-none">
              {paragraphs.map((para, i) => (
                <p key={i} className="text-muted-foreground leading-relaxed mb-5 text-base md:text-lg">
                  {para}
                </p>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-24 bg-card/30 border-t border-border">
        <div className="max-w-2xl mx-auto px-4 md:px-6 text-center">
          <FadeIn>
            <h2 className="text-2xl md:text-3xl font-heading font-bold text-foreground mb-4">
              Ready to Protect Your Drafting Business?
            </h2>
            <p className="text-muted-foreground mb-8">
              Get a free quote in 15 minutes. No obligation. A specialist who understands
              your trade will walk you through your options.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/quote"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-all hover:shadow-lg hover:shadow-primary/20"
              >
                Get a Free Quote
                <ArrowRight className="w-5 h-5" />
              </Link>
              <a
                href="tel:8449675247"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 border border-border text-foreground rounded-lg font-semibold hover:bg-muted transition-all"
              >
                (844) 967-5247
              </a>
            </div>
          </FadeIn>
        </div>
      </section>

      <Footer />
    </main>
  );
}
