"use client";

import { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { ArrowUpRight, CheckCircle2, Code2, ExternalLink, Maximize2 } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  premiumEase,
  reducedMotionVariants,
  revealVariants,
  revealViewport,
} from "@/lib/motion";
import type { Project } from "@/data/projects";
import { useLanguage } from "@/lib/i18n";

interface ProjectCardProps {
  project: Project;
  onInspect: () => void;
}

export default function ProjectCard({ project, onInspect }: ProjectCardProps) {
  const { t } = useLanguage();
  const shouldReduceMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);

  const images = project.images;
  const activeImage = images[activeIndex] ?? images[0];
  const isWebPageShot = project.id === "seoulsync";

  return (
    <motion.article
      initial="hidden"
      whileInView="visible"
      variants={shouldReduceMotion ? reducedMotionVariants : revealVariants}
      viewport={revealViewport}
      className={cn(
        "group grid grid-cols-1 overflow-hidden rounded-2xl border bg-card transition-all duration-300 lg:grid-cols-12",
        project.featured
          ? "border-emerald-brand/40 shadow-sm hover:border-emerald-brand/70 hover:shadow-lg"
          : "border-border hover:border-foreground/25 hover:shadow-lg"
      )}
    >
      {/* Studio Mockup Stage */}
      <div className="flex flex-col justify-center gap-3.5 border-b border-border bg-surface/75 p-4 sm:p-6 lg:col-span-6 lg:border-r lg:border-b-0">
        <button
          type="button"
          onClick={onInspect}
          aria-label={`${t("inspectMockup")}: ${project.title}`}
          className="relative block aspect-[16/10] w-full overflow-hidden rounded-xl border border-border/80 bg-muted/40 text-left shadow-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          {activeImage && (
            <AnimatePresence mode="wait">
              <motion.img
                key={activeImage.src}
                src={activeImage.src}
                alt={`${project.title} – ${activeImage.label}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{
                  duration: shouldReduceMotion ? 0.1 : 0.18,
                  ease: premiumEase,
                }}
                className={cn(
                  "h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]",
                  isWebPageShot ? "object-top" : "object-center"
                )}
              />
            </AnimatePresence>
          )}
        </button>

        {/* Below-frame Controls (never obscures mockup UI) */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          {images.length > 1 ? (
            <div
              role="tablist"
              aria-label={`${project.title} ${t("screenshots")}`}
              className="flex max-w-full flex-wrap items-center gap-1 rounded-xl border border-border bg-background p-1"
            >
              {images.map((img, index) => (
                <button
                  key={img.label}
                  type="button"
                  role="tab"
                  aria-selected={activeIndex === index}
                  onClick={() => setActiveIndex(index)}
                  className={cn(
                    "min-h-8 shrink-0 rounded-lg px-2.5 py-1 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                    activeIndex === index
                      ? "bg-foreground text-background shadow-xs"
                      : "text-muted-foreground hover:bg-surface hover:text-foreground"
                  )}
                >
                  {img.label}
                </button>
              ))}
            </div>
          ) : (
            <span className="font-mono text-xs text-muted-foreground">
              {activeImage?.label}
            </span>
          )}

          <button
            type="button"
            onClick={onInspect}
            aria-label={`${t("inspectMockup")}: ${project.title}`}
            className="ml-auto inline-flex min-h-9 items-center gap-1.5 rounded-full border border-border bg-background px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:border-foreground/30 hover:bg-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <Maximize2 className="h-3.5 w-3.5 text-muted-foreground" />
            <span>{t("inspectMockup")}</span>
          </button>
        </div>
      </div>

      {/* Project Engineering Details */}
      <div className="flex flex-col justify-between p-6 sm:p-7 lg:col-span-6 lg:p-8">
        <div>
          {/* Category & Featured Status */}
          <div className="mb-3 flex flex-wrap items-center gap-2">
            {project.featured && (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-brand/30 bg-emerald-brand/10 px-2.5 py-0.5 text-xs font-semibold text-emerald-brand">
                <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-emerald-brand" />
                {t("featuredBadge")}
              </span>
            )}
            <span className="rounded-full border border-border bg-surface px-2.5 py-0.5 font-mono text-[11px] font-medium text-muted-foreground">
              {project.category}
            </span>
          </div>

          <h3 className="text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
            {project.title}
          </h3>

          <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground sm:text-[15px]">
            {project.description}
          </p>

          {/* Engineering Highlights */}
          <div className="mt-5">
            <p className="mb-2 font-mono text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
              {t("keyHighlights")}
            </p>
            <ul className="space-y-1.5">
              {project.highlights.map((highlight) => (
                <li
                  key={highlight}
                  className="flex items-start gap-2 text-xs leading-relaxed text-foreground/85 sm:text-[13px]"
                >
                  <CheckCircle2
                    aria-hidden="true"
                    className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-brand"
                  />
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-6 space-y-4">
          {/* Tech Stack Badges */}
          <div className="flex flex-wrap gap-1.5">
            {project.tech.map((technology) => (
              <span
                key={technology}
                className="rounded-md border border-border/80 bg-surface/70 px-2.5 py-0.5 font-mono text-[11px] font-medium text-foreground/85"
              >
                {technology}
              </span>
            ))}
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-2.5 border-t border-border/70 pt-4">
            {project.liveLinks.map((link) => (
              <a
                key={link.url}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-10 items-center gap-1.5 rounded-full bg-foreground px-4 py-2 text-xs font-medium text-background transition-colors hover:bg-foreground/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                <span>{link.label}</span>
                <ArrowUpRight className="h-3.5 w-3.5 opacity-80" />
              </a>
            ))}

            {project.githubLinks.map((link) => (
              <a
                key={link.url}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-border bg-background px-4 py-2 text-xs font-medium text-foreground transition-colors hover:bg-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <Code2 className="h-3.5 w-3.5" />
                <span>{link.label}</span>
                <ArrowUpRight className="h-3.5 w-3.5 opacity-70" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </motion.article>
  );
}
