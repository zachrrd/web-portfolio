"use client";

import { motion, useReducedMotion } from "framer-motion";
import { reducedMotionVariants, revealVariants, revealViewport } from "@/lib/motion";
import { cn } from "@/lib/utils";

interface Props {
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  className?: string;
}

export default function SectionHeading({
  title,
  subtitle,
  align = "left",
  className,
}: Props) {
  const shouldReduceMotion = useReducedMotion();
  const variants = shouldReduceMotion ? reducedMotionVariants : revealVariants;
  const isCentered = align === "center";

  return (
    <div
      className={cn(
        "mb-10 sm:mb-12",
        isCentered ? "text-center mx-auto" : "text-left",
        className
      )}
    >
      <motion.h2
        initial="hidden"
        whileInView="visible"
        variants={variants}
        viewport={revealViewport}
        className="text-3xl font-semibold tracking-[-0.025em] text-foreground sm:text-4xl"
      >
        {title}
      </motion.h2>
      {subtitle && (
        <motion.p
          initial="hidden"
          whileInView="visible"
          variants={variants}
          viewport={revealViewport}
          transition={{ delay: shouldReduceMotion ? 0 : 0.06 }}
          className={cn(
            "mt-3 text-base leading-relaxed text-muted-foreground sm:text-lg",
            isCentered ? "mx-auto max-w-xl" : "max-w-2xl"
          )}
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  );
}
