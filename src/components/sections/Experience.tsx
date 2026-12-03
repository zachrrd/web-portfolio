"use client";

import { motion, useReducedMotion } from "framer-motion";
import SectionHeading from "@/components/shared/SectionHeading";
import {
  premiumEase,
  reducedMotionVariants,
  revealVariants,
  revealViewport,
} from "@/lib/motion";
import { useLanguage } from "@/lib/i18n";

const companies = [
  "PT. Dumbways Indonesia Teknologi",
  "PT. Dumbways Indonesia Teknologi",
  "PT. Bamboomedia Cipta Persada",
  "PT. Timedoor Indonesia",
  "SMK Negeri 1 Denpasar",
];

export default function Experience() {
  const shouldReduceMotion = useReducedMotion();
  const { t } = useLanguage();
  const roles = t("roles");
  const periods = t("periods");
  const descriptions = t("experienceDescriptions");
  const types = t("experienceTypes");

  return (
    <section
      id="experience"
      className="border-t border-border/60 bg-surface/55 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-4">
            <SectionHeading
              title={t("experienceTitle")}
              subtitle={t("experienceSubtitle")}
              className="mb-0 lg:sticky lg:top-24"
            />
          </div>

          <div className="space-y-4 lg:col-span-8">
            {companies.map((company, index) => (
              <motion.article
                key={`${company}-${index}`}
                initial="hidden"
                whileInView="visible"
                variants={shouldReduceMotion ? reducedMotionVariants : revealVariants}
                viewport={revealViewport}
                transition={{
                  duration: shouldReduceMotion ? 0.2 : 0.5,
                  ease: premiumEase,
                  delay: shouldReduceMotion ? 0 : Math.min(index * 0.05, 0.2),
                }}
                className="rounded-2xl border border-border bg-card p-6 transition-colors duration-200 hover:border-foreground/20"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="rounded-full border border-border bg-surface px-2.5 py-0.5 font-mono text-[11px] font-medium text-muted-foreground">
                    {types[index]}
                  </span>
                  <span className="font-mono text-xs tabular-nums text-muted-foreground">
                    {periods[index]}
                  </span>
                </div>

                <h3 className="mt-3 text-lg font-semibold tracking-tight text-foreground">
                  {roles[index]}
                </h3>

                <p className="mt-0.5 text-sm font-medium text-emerald-brand">
                  {company}
                </p>

                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {descriptions[index]}
                </p>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
