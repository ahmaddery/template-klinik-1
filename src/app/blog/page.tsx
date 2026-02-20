import Link from "next/link";
import { blogPosts } from "@/data/clinic-data";
import type { Metadata } from "next";
import BlogCard from "@/components/blog/BlogCard";
import { Badge } from "@/components/ui/badge";

export const metadata: Metadata = {
  title: "Blog Kesehatan - Klinik Sehat Sentosa",
  description:
    "Baca artikel kesehatan terbaru dari tim medis Klinik Sehat Sentosa. Tips kesehatan, berita klinik, dan informasi penanganan pertama.",
};

const categories = [
  "Semua",
  ...Array.from(new Set(blogPosts.map((p) => p.category))),
];

export default function BlogPage() {
  return (
    <>
      {/* Hero Header */}
      <section className="relative overflow-hidden bg-gradient-to-br from-teal-900 via-teal-800 to-teal-600 text-white py-20 lg:py-28">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute -top-40 -right-40 w-96 h-96 rounded-full bg-white/20 blur-3xl" />
          <div className="absolute -bottom-40 -left-40 w-96 h-96 rounded-full bg-teal-400/20 blur-3xl" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex items-center justify-center gap-2 text-sm text-teal-100 mb-4">
            <Link href="/" className="hover:text-white transition-colors">
              Beranda
            </Link>
            <span>/</span>
            <span>Blog</span>
          </div>

          <h1 className="text-4xl sm:text-5xl font-bold mb-6">
            Blog & Artikel Kesehatan
          </h1>

          <p className="text-xl text-teal-100 max-w-2xl mx-auto">
            Informasi kesehatan terpercaya dari tim medis kami
          </p>
        </div>

        {/* Wave Separator */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg
            viewBox="0 0 1440 120"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full"
          >
            <path
              d="M0 120L60 105C120 90 240 60 360 45C480 30 600 30 720 37.5C840 45 960 60 1080 67.5C1200 75 1320 75 1380 75L1440 75V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z"
              fill="white"
            />
          </svg>
        </div>
      </section>

      {/* Blog Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Categories */}
          <div className="flex flex-wrap justify-center gap-2 mb-12">
            {categories.map((cat) => (
              <Badge
                key={cat}
                variant="outline"
                className="px-4 py-2 text-sm cursor-default hover:bg-slate-50"
              >
                {cat}
              </Badge>
            ))}
          </div>

          {/* Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post, index) => (
              <BlogCard key={post.slug} post={post} index={index} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
