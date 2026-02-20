"use client";

import { motion } from "framer-motion";

interface LineRevealProps {
  className?: string;
  color?: string;
  height?: number;
  delay?: number;
  duration?: number;
  width?: string;
  style?: React.CSSProperties;
}

export default function LineReveal({
  className = "",
  color = "var(--color-primary)",
  height = 3,
  delay = 0,
  duration = 0.8,
  width = "60px",
  style = {},
}: LineRevealProps) {
  return (
    <motion.div
      className={className}
      initial={{ scaleX: 0, originX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true }}
      transition={{
        duration,
        delay,
        ease: [0.25, 0.1, 0.25, 1],
      }}
      style={{
        backgroundColor: color,
        height,
        width,
        borderRadius: height / 2,
        margin: "1rem auto 0",
        ...style,
      }}
    />
  );
}
