"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import SectionHeading from "@/components/shared/SectionHeading";
import { skills } from "@/data/skills";
import { premiumEase, reducedMotionVariants, revealVariants, revealViewport } from "@/lib/motion";
import { useLanguage } from "@/lib/i18n";
import { cn } from "@/lib/utils";

export default function Skills() {
  const shouldReduceMotion = useReducedMotion();
  const { t } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  const categoryLabels = t("skillCategories");
  const visibleCategories =
    selectedCategory === "all"
      ? skills
      : skills.filter((category) => category.id === selectedCategory);

  return (
    <section
      id="skills"
      className="border-t border-border/60 bg-surface/55 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            title={t("skillsTitle")}
            subtitle={t("skillsSubtitle")}
            className="mb-0"
          />

          {/* Category Filter */}
          <div
            role="group"
            aria-label={t("skillsTitle")}
            className="flex flex-wrap gap-2"
          >
            <button
              type="button"
              aria-pressed={selectedCategory === "all"}
              onClick={() => setSelectedCategory("all")}
              className={cn(
                "min-h-9 rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                selectedCategory === "all"
                  ? "border-foreground bg-foreground text-background"
                  : "border-border bg-card text-muted-foreground hover:border-foreground/30 hover:text-foreground"
              )}
            >
              {t("allCategories")}
            </button>
            {skills.map((category, index) => (
              <button
                key={category.id}
                type="button"
                aria-pressed={selectedCategory === category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={cn(
                  "min-h-9 rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                  selectedCategory === category.id
                    ? "border-foreground bg-foreground text-background"
                    : "border-border bg-card text-muted-foreground hover:border-foreground/30 hover:text-foreground"
                )}
              >
                {categoryLabels[index]}
              </button>
            ))}
          </div>
        </div>

        <div
          className={cn(
            "mt-10 grid gap-5 sm:mt-12",
            visibleCategories.length === 1
              ? "grid-cols-1"
              : "grid-cols-1 md:grid-cols-2 lg:grid-cols-3"
          )}
        >
          {visibleCategories.map((category) => {
            const categoryIndex = skills.findIndex((s) => s.id === category.id);
            return (
              <motion.div
                key={category.id}
                initial="hidden"
                whileInView="visible"
                variants={shouldReduceMotion ? reducedMotionVariants : revealVariants}
                viewport={revealViewport}
                transition={{
                  duration: shouldReduceMotion ? 0.2 : 0.5,
                  ease: premiumEase,
                  delay: shouldReduceMotion ? 0 : Math.min(categoryIndex * 0.04, 0.2),
                }}
                className="flex flex-col rounded-2xl border border-border bg-card p-6 transition-colors duration-200 hover:border-foreground/20"
              >
                <div className="mb-4 flex items-center justify-between border-b border-border/70 pb-3">
                  <h3 className="text-base font-semibold tracking-tight text-foreground">
                    {categoryLabels[categoryIndex]}
                  </h3>
                  <span className="font-mono text-xs tabular-nums text-muted-foreground">
                    {category.items.length}
                  </span>
                </div>

                <div className="flex flex-wrap gap-2">
                  {category.items.map((item) => {
                    const Icon = item.icon;
                    return (
                      <span
                        key={item.name}
                        className="inline-flex items-center gap-2 rounded-lg border border-border/80 bg-background px-3 py-1.5 text-xs font-medium text-foreground/90 transition-colors hover:border-emerald-brand/50 hover:bg-surface sm:text-[13px]"
                      >
                        <Icon className="h-3.5 w-3.5 shrink-0 text-muted-foreground" />
                        <span>{item.name}</span>
                      </span>
                    );
                  })}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
