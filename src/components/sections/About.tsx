"use client";

import { motion, useReducedMotion } from "framer-motion";
import SectionHeading from "@/components/shared/SectionHeading";
import { reducedMotionVariants, revealVariants, revealViewport } from "@/lib/motion";
import { useLanguage } from "@/lib/i18n";

export default function About() {
  const shouldReduceMotion = useReducedMotion();
  const { t } = useLanguage();
  const facts = t("aboutFacts");
  const paragraphs = t("about");

  return (
    <section id="about" className="border-t border-border/60 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <SectionHeading
              title={t("aboutTitle")}
              subtitle={t("aboutSubtitle")}
              className="mb-8"
            />

            <dl className="divide-y divide-border/70 border-y border-border/70">
              {facts.map((fact) => (
                <div
                  key={fact.label}
                  className="flex flex-col gap-1 py-3.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4"
                >
                  <dt className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
                    {fact.label}
                  </dt>
                  <dd className="text-sm font-medium text-foreground sm:text-right">
                    {fact.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            variants={shouldReduceMotion ? reducedMotionVariants : revealVariants}
            viewport={revealViewport}
            className="space-y-5 lg:col-span-7 lg:pt-2"
          >
            {paragraphs.map((paragraph, index) => (
              <p
                key={paragraph}
                className={
                  index === 0
                    ? "text-base leading-relaxed font-medium text-foreground/90 sm:text-lg"
                    : "text-base leading-relaxed text-muted-foreground"
                }
              >
                {paragraph}
              </p>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
