"use client";

import { motion, type Variants, type HTMLMotionProps } from "framer-motion";
import { type ReactNode, type ElementType } from "react";

interface StaggerContainerProps {
  children: ReactNode;
  staggerDelay?: number;
  className?: string;
  once?: boolean;
  amount?: number;
  delayChildren?: number;
  component?: ElementType;
  style?: React.CSSProperties;
}

export const staggerItemVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: [0.25, 0.1, 0.25, 1],
    },
  },
};

export default function StaggerContainer({
  children,
  staggerDelay = 0.1,
  className = "",
  once = true,
  amount = 0.1,
  delayChildren = 0.1,
  component: Component = "div",
  style,
}: StaggerContainerProps) {
  const MotionComponent = motion(Component) as typeof motion.div;

  return (
    <MotionComponent
      initial="hidden"
      whileInView="visible"
      viewport={{ once, amount }}
      variants={{
        hidden: { opacity: 0 },
        visible: {
          opacity: 1,
          transition: {
            staggerChildren: staggerDelay,
            delayChildren,
          },
        },
      }}
      className={className}
      style={style}
    >
      {children}
    </MotionComponent>
  );
}

export function StaggerItem({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <motion.div variants={staggerItemVariants} className={className}>
      {children}
    </motion.div>
  );
}
