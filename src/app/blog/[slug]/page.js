// src/app/blog/[slug]/page.js
import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import blogPosts, { getPublishedPosts, getPostBySlug, formatDate } from "../../components/blogs_items/blog/blogPosts";
import RetiredPage, { retiredMetadata } from "../../_retired/RetiredPage";
import ArticleBody from "./ArticleBody";
import styles from "./ArticlePage.module.css";

// Pre-render only currently published posts.
// Future posts 404 until their publish date arrives.
// Only the paths generateStaticParams lists exist; anything else is a 404 (static export).
export const dynamicParams = false;

// Cut at a sentence or word, never inside one
const summary = (text = "") => {
  if (text.length <= 158) return text;
  const cut = text.slice(0, 157);
  const end = Math.max(cut.lastIndexOf(". "), cut.lastIndexOf("? "));
  return end > 90 ? cut.slice(0, end + 1) : `${cut.slice(0, cut.lastIndexOf(" "))}…`;
};

// Withdrawn posts keep their URL: it forwards to a current page and is kept out of search.
const withdrawnPost = (slug) => blogPosts.find((p) => p.slug === slug && p.withdrawn) || null;

export async function generateStaticParams() {
  return [
    ...getPublishedPosts().map((post) => ({ slug: post.slug })),
    ...blogPosts.filter((p) => p.withdrawn).map((p) => ({ slug: p.slug })),
  ];
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  if (withdrawnPost(slug)) return retiredMetadata("Page moved");
  const post = getPostBySlug(slug);
  if (!post) return { title: "Not Found | Sageion Blog" };
  return {
    title: `${post.title} | Sageion Blog`,
    description: summary(post.excerpt),
    openGraph: {
      type: "article",
      publishedTime: post.publishedAt,
      title: post.title,
      description: post.excerpt,
      images: [post.image],
    },
  };
}

export default async function BlogArticlePage({ params }) {
  const { slug } = await params;
  const withdrawn = withdrawnPost(slug);
  if (withdrawn) {
    return <RetiredPage {...(withdrawn.forward || { to: "/billing/", label: "usage and data custody" })} />;
  }
  const post = getPostBySlug(slug);

  if (!post) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: summary(post.excerpt),
    image: post.image,
    datePublished: post.publishedAt,
    author: { "@type": "Organization", name: post.author, url: "https://sageion.com/" },
    publisher: {
      "@type": "Organization",
      name: "Sageion",
      logo: { "@type": "ImageObject", url: "https://sageion.com/logo/sageion-logo.png" },
    },
    mainEntityOfPage: `https://sageion.com/blog/${post.slug}/`,
  };

  return (
    <article className={styles.page}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className={styles.container}>
        <Link href="/blog" className={styles.backLink}>
          ← Back to Blog
        </Link>

        {post.category && (
          <span className={styles.category}>{post.category}</span>
        )}

        <h1 className={styles.title}>{post.title}</h1>

        <div className={styles.meta}>
          <span className={styles.metaItem}>
            <span className={styles.avatar}>{post.author.charAt(0)}</span>
            {post.author}
          </span>
          <span className={styles.metaItem}>📖 {post.readTime}</span>
          <span className={styles.metaItem}>
            📅 {formatDate(post.publishedAt)}
          </span>
        </div>

        <img
          src={post.image}
          alt={post.title}
          className={styles.heroImage}
        />

        <ArticleBody slug={post.slug} />

        {post.tags && post.tags.length > 0 && (
          <div className={styles.tagRow}>
            {post.tags.map((tag) => (
              <span key={tag} className={styles.tag}>
                {tag}
              </span>
            ))}
          </div>
        )}

        <div className={styles.cta}>
          <h2>Ready to build AI on your existing APIs?</h2>
          <p>
            Book a demo and we'll walk through the exact workflows for your use
            case — using your own backend, no commitment.
          </p>
          <div className={styles.ctaButtons}>
            <Link href="/contact_us" className={styles.primaryBtn}>
              Book a Demo →
            </Link>
            <Link href="/pricing" className={styles.secondaryBtn}>
              See Pricing
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}