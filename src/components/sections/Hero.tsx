"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowUpRight, Layers, ShieldCheck, Sparkles, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { socials } from "@/data/socials";
import {
  heroEnterVariants,
  premiumEase,
  reducedMotionVariants,
  staggerVariants,
} from "@/lib/motion";
import { useLanguage } from "@/lib/i18n";
import { cn } from "@/lib/utils";

const capabilityIcons = [Sparkles, Zap, ShieldCheck, Layers];

export default function Hero() {
  const shouldReduceMotion = useReducedMotion();
  const itemVariants = shouldReduceMotion ? reducedMotionVariants : heroEnterVariants;
  const { t } = useLanguage();
  const [activeCapability, setActiveCapability] = useState(0);

  const snapshotItems = t("snapshotItems");

  return (
    <section className="relative flex min-h-[min(100svh,56rem)] items-center overflow-hidden pt-24 pb-16 sm:pt-28 sm:pb-20">
      {/* Subtle architectural dot-grid backdrop */}
      <div
        aria-hidden="true"
        className="bg-architectural-grid pointer-events-none absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_35%,black_30%,transparent_100%)]"
      />

      <div className="relative mx-auto w-full max-w-6xl px-5 sm:px-6">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Primary Identity & Positioning */}
          <motion.div
            className="lg:col-span-7"
            variants={shouldReduceMotion ? undefined : staggerVariants}
            initial="hidden"
            animate="visible"
          >
            <motion.div
              variants={itemVariants}
              className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-border bg-card/90 px-3.5 py-1.5 text-xs font-medium text-muted-foreground shadow-xs"
            >
              <span
                aria-hidden="true"
                className="h-2 w-2 rounded-full bg-emerald-brand"
              />
              <span>{t("heroStatus")}</span>
            </motion.div>

            <motion.h1
              variants={itemVariants}
              className="text-4xl font-bold tracking-[-0.035em] text-foreground sm:text-5xl lg:text-[3.35rem] lg:leading-[1.08]"
            >
              {t("heroGreeting")}
            </motion.h1>

            <motion.p
              variants={itemVariants}
              className="mt-3 text-xl font-medium tracking-[-0.015em] text-foreground/85 sm:text-2xl"
            >
              {t("heroHeadline")}
            </motion.p>

            <motion.p
              variants={itemVariants}
              className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg"
            >
              {t("heroIntro")}
            </motion.p>

            <motion.div
              variants={itemVariants}
              className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center"
            >
              <a href="#projects" className="w-full sm:w-auto">
                <Button
                  size="lg"
                  className="h-11 w-full rounded-full px-7 text-sm font-medium sm:w-auto"
                >
                  <span>{t("viewProjects")}</span>
                  <ArrowUpRight className="ml-1.5 h-4 w-4" />
                </Button>
              </a>

              <a href="#contact" className="w-full sm:w-auto">
                <Button
                  size="lg"
                  variant="outline"
                  className="h-11 w-full rounded-full px-7 text-sm font-medium sm:w-auto"
                >
                  {t("contactMe")}
                </Button>
              </a>
            </motion.div>

            <motion.div
              variants={itemVariants}
              className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-border/70 pt-5 text-xs text-muted-foreground"
            >
              <span className="font-mono">{t("heroFactStack")}</span>
              <span aria-hidden="true" className="hidden sm:inline text-border">
                /
              </span>
              <div className="flex items-center gap-4">
                {socials.slice(0, 2).map((social) => (
                  <a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-medium text-foreground/80 transition-colors hover:text-emerald-brand"
                  >
                    <span>{social.name}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                ))}
              </div>
            </motion.div>
          </motion.div>

          {/* Right Column: Interactive Engineering Focus Card */}
          <motion.div
            className="lg:col-span-5"
            initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: shouldReduceMotion ? 0.15 : 0.6,
              delay: shouldReduceMotion ? 0 : 0.14,
              ease: premiumEase,
            }}
          >
            <div className="rounded-2xl border border-border bg-card p-5 shadow-sm sm:p-6">
              <div className="mb-4 flex items-center justify-between border-b border-border/70 pb-3.5">
                <h2 className="text-sm font-semibold tracking-tight text-foreground">
                  {t("snapshotTitle")}
                </h2>
                <span className="font-mono text-xs tabular-nums text-muted-foreground">
                  Web · Mobile · AI
                </span>
              </div>

              <div className="space-y-2">
                {snapshotItems.map((item, index) => {
                  const Icon = capabilityIcons[index] ?? Layers;
                  const isActive = activeCapability === index;
                  return (
                    <button
                      key={item.label}
                      type="button"
                      onClick={() => setActiveCapability(index)}
                      onMouseEnter={() => setActiveCapability(index)}
                      className={cn(
                        "flex w-full items-start gap-3.5 rounded-xl border p-3.5 text-left transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                        isActive
                          ? "border-emerald-brand/45 bg-surface shadow-xs"
                          : "border-transparent bg-transparent hover:border-border hover:bg-surface/60"
                      )}
                    >
                      <span
                        className={cn(
                          "mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border transition-colors",
                          isActive
                            ? "border-emerald-brand/30 bg-emerald-brand/10 text-emerald-brand"
                            : "border-border bg-background text-muted-foreground"
                        )}
                      >
                        <Icon className="h-4 w-4" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-sm font-medium text-foreground">
                          {item.label}
                        </span>
                        <span className="mt-0.5 block font-mono text-xs leading-relaxed text-muted-foreground">
                          {item.detail}
                        </span>
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-border/70 pt-3.5 font-mono text-xs text-muted-foreground">
                <span>{t("heroFactDomains")}</span>
                <a
                  href="#projects"
                  className="inline-flex items-center gap-1 font-sans text-xs font-medium text-foreground hover:text-emerald-brand transition-colors"
                >
                  <span>4 Apps</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator (desktop) */}
      <motion.div
        initial={shouldReduceMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{
          delay: shouldReduceMotion ? 0 : 0.45,
          duration: 0.5,
          ease: premiumEase,
        }}
        className="group absolute bottom-6 left-1/2 hidden -translate-x-1/2 lg:flex"
      >
        <a
          href="#about"
          aria-label={t("scrollAbout")}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-border/70 bg-card/80 text-muted-foreground transition-colors hover:border-foreground/30 hover:text-foreground"
        >
          <ArrowDown
            aria-hidden="true"
            className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5"
          />
        </a>
      </motion.div>
    </section>
  );
}
