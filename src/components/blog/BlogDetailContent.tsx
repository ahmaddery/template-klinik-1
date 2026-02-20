"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import type { BlogPost } from "@/data/clinic-data";
import { Calendar, User, ArrowRight, Stethoscope } from "lucide-react";

interface BlogDetailContentProps {
  post: BlogPost;
  relatedPosts: BlogPost[];
}

const icons: Record<string, string> = {
  "Tips Kesehatan": "💡",
  "Berita Klinik": "📰",
  "Penanganan Pertama": "🚑",
};

const categoryColors: Record<string, string> = {
  "Tips Kesehatan": "bg-blue-50 text-blue-700",
  "Berita Klinik": "bg-purple-50 text-purple-700",
  "Penanganan Pertama": "bg-red-50 text-red-700",
};

export default function BlogDetailContent({ post, relatedPosts }: BlogDetailContentProps) {
  // Simple markdown-to-html conversion for headings, bold, and lists
  const renderContent = (content: string) => {
    const lines = content.trim().split("\n");
    const elements: React.ReactNode[] = [];
    let listItems: string[] = [];
    let listType: "ul" | "ol" | null = null;

    const flushList = () => {
      if (listItems.length > 0 && listType) {
        const Tag = listType;
        elements.push(
          <Tag key={`list-${elements.length}`} className="space-y-2 my-4 ml-6">
            {listItems.map((item, i) => (
              <li key={i} className="text-muted-foreground leading-relaxed" dangerouslySetInnerHTML={{ __html: parseBold(item) }} />
            ))}
          </Tag>
        );
        listItems = [];
        listType = null;
      }
    };

    const parseBold = (text: string) => {
      return text.replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>");
    };

    for (const line of lines) {
      const trimmed = line.trim();
      if (!trimmed) {
        flushList();
        continue;
      }

      if (trimmed.startsWith("## ")) {
        flushList();
        elements.push(
          <motion.h2
            key={`h2-${elements.length}`}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-2xl font-bold mt-8 mb-4 text-slate-900"
          >
            {trimmed.slice(3)}
          </motion.h2>
        );
      } else if (trimmed.startsWith("### ")) {
        flushList();
        elements.push(
          <motion.h3
            key={`h3-${elements.length}`}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-xl font-semibold mt-6 mb-3 text-slate-900"
          >
            {trimmed.slice(4)}
          </motion.h3>
        );
      } else if (trimmed.startsWith("- ")) {
        if (listType !== "ul") {
          flushList();
          listType = "ul";
        }
        listItems.push(trimmed.slice(2));
      } else if (/^\d+\.\s/.test(trimmed)) {
        if (listType !== "ol") {
          flushList();
          listType = "ol";
        }
        listItems.push(trimmed.replace(/^\d+\.\s/, ""));
      } else {
        flushList();
        elements.push(
          <motion.p
            key={`p-${elements.length}`}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-muted-foreground leading-relaxed mb-4"
            dangerouslySetInnerHTML={{ __html: parseBold(trimmed) }}
          />
        );
      }
    }
    flushList();

    return elements;
  };

  return (
    <>
      {/* Featured image placeholder */}
      <motion.div
        className="aspect-video bg-gradient-to-br from-teal-50 to-slate-100 rounded-2xl flex items-center justify-center mb-8 overflow-hidden"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6 }}
      >
        <motion.span
          className="text-8xl"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.3, type: "spring", stiffness: 200 }}
        >
          {icons[post.category] || "📝"}
        </motion.span>
      </motion.div>

      {/* Article Content */}
      <article className="prose prose-slate max-w-none">
        {renderContent(post.content)}
      </article>

      {/* Share & CTA */}
      <motion.div
        className="mt-12"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <Card className="bg-gradient-to-br from-teal-50 to-white border-teal-100"

        >
          <CardContent className="p-8 text-center"
          >
            <div className="w-16 h-16 mx-auto mb-4 bg-teal-100 rounded-full flex items-center justify-center"
            >
              <Stethoscope className="w-8 h-8 text-teal-600" />
            </div>
            <h3 className="text-xl font-semibold mb-2"
            >
              Butuh Konsultasi Lebih Lanjut?
            </h3>
            <p className="text-muted-foreground mb-6 max-w-md mx-auto"
            >
              Jika Anda memiliki pertanyaan mengenai topik ini, jangan ragu untuk berkonsultasi dengan dokter kami.
            </p>
            <Button className="bg-teal-600 hover:bg-teal-700 text-white" asChild
            >
              <Link href="/reservasi"
              >
                Buat Janji Temu
              </Link>
            </Button>
          </CardContent>
        </Card>
      </motion.div>

      {/* Related Posts */}
      {relatedPosts.length > 0 && (
        <motion.div
          className="mt-16"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <h2 className="text-2xl font-bold mb-8">Artikel Lainnya</h2>
          <div className="grid sm:grid-cols-2 gap-6">
            {relatedPosts.map((rp, index) => (
              <motion.div
                key={rp.slug}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Link href={`/blog/${rp.slug}`} className="block group"
                >
                  <Card className="h-full overflow-hidden hover:shadow-card transition-all duration-300 border-0 shadow-soft"
                  >
                    <CardContent className="p-0"
                    >
                      {/* Image */}
                      <div className="aspect-video bg-gradient-to-br from-slate-50 to-slate-100 flex items-center justify-center"
                      >
                        <motion.span
                          className="text-4xl group-hover:scale-110 transition-transform"
                          initial={{ scale: 0 }}
                          whileInView={{ scale: 1 }}
                          viewport={{ once: true }}
                          transition={{ delay: index * 0.1, type: "spring", stiffness: 200 }}
                        >
                          {icons[rp.category] || "📝"}
                        </motion.span>
                      </div>
                      {/* Content */}
                      <div className="p-5"
                      >
                        <Badge className={`mb-2 border-0 ${categoryColors[rp.category] || "bg-slate-100 text-slate-700"}`}
                        >
                          {rp.category}
                        </Badge>
                        <h3 className="font-semibold mb-2 line-clamp-2 group-hover:text-teal-600 transition-colors"
                        >
                          {rp.title}
                        </h3>
                        <div className="flex items-center gap-3 text-xs text-muted-foreground"
                        >
                          <span className="flex items-center gap-1"
                          >
                            <User className="w-3 h-3" />
                            {rp.author}
                          </span>
                          <span className="flex items-center gap-1"
                          >
                            <Calendar className="w-3 h-3" />
                            {rp.date}
                          </span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              </motion.div>
            ))}
          </div>
        </motion.div>
      )}
    </>
  );
}
