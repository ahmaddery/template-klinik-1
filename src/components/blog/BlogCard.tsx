"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import type { BlogPost } from "@/data/clinic-data";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar, User } from "lucide-react";

interface BlogCardProps {
  post: BlogPost;
  index: number;
}

const icons: Record<string, string> = {
  "Tips Kesehatan": "💡",
  "Berita Klinik": "📰",
  "Penanganan Pertama": "🚑",
};

const categoryColors: Record<string, string> = {
  "Tips Kesehatan": "bg-blue-50 text-blue-700 hover:bg-blue-100",
  "Berita Klinik": "bg-purple-50 text-purple-700 hover:bg-purple-100",
  "Penanganan Pertama": "bg-red-50 text-red-700 hover:bg-red-100",
};

export default function BlogCard({ post, index }: BlogCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <Link href={`/blog/${post.slug}`} className="block group">
        <Card className="h-full overflow-hidden hover:shadow-card transition-all duration-300 border-0 shadow-soft">
          <CardContent className="p-0">
            {/* Image Placeholder */}
            <div className="aspect-[16/10] bg-gradient-to-br from-teal-50 to-slate-100 flex items-center justify-center relative overflow-hidden">
              <motion.span
                className="text-6xl group-hover:scale-110 transition-transform duration-300"
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 + 0.1, type: "spring", stiffness: 200 }}
              >
                {icons[post.category] || "📝"}
              </motion.span>
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>

            {/* Content */}
            <div className="p-6">
              <Badge
                className={`mb-3 border-0 ${categoryColors[post.category] || "bg-slate-100 text-slate-700"}`}
              >
                {post.category}
              </Badge>

              <h3 className="text-lg font-semibold mb-2 line-clamp-2 group-hover:text-teal-600 transition-colors">
                {post.title}
              </h3>

              <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                {post.excerpt}
              </p>

              <div className="flex items-center gap-4 text-xs text-muted-foreground">
                <span className="flex items-center gap-1">
                  <User className="w-3 h-3" />
                  {post.author}
                </span>
                <span className="flex items-center gap-1">
                  <Calendar className="w-3 h-3" />
                  {post.date}
                </span>
              </div>
            </div>
          </CardContent>
        </Card>
      </Link>
    </motion.div>
  );
}
