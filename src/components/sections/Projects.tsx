"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, CheckCircle2, Code2, ExternalLink, X } from "lucide-react";
import SectionHeading from "@/components/shared/SectionHeading";
import ProjectCard from "@/components/shared/ProjectCard";
import { projects, type Project } from "@/data/projects";
import { useLanguage } from "@/lib/i18n";
import { premiumEase } from "@/lib/motion";
import { cn } from "@/lib/utils";

const filterMatches = (project: Project, filterIndex: number) => {
  if (filterIndex === 0) return true;
  if (filterIndex === 1) return project.id === "kasirnota";
  if (filterIndex === 2) return project.id === "cleanrideneo";
  if (filterIndex === 3) return project.id === "watchlist" || project.id === "seoulsync";
  return true;
};

export default function Projects() {
  const { t } = useLanguage();
  const shouldReduceMotion = useReducedMotion();
  const [activeFilter, setActiveFilter] = useState(0);
  const [inspectedIndex, setInspectedIndex] = useState<number | null>(null);
  const [modalImageIndex, setModalImageIndex] = useState(0);

  const projectTranslations = t("projectsData");
  const filterLabels = t("projectFilters");

  const localizedProjects: Project[] = projects.map((project, index) => {
    const tr = projectTranslations[index];
    return {
      ...project,
      title: tr.title,
      category: tr.category,
      description: tr.description,
      highlights: tr.highlights,
      images: project.images.map((image, imgIdx) => ({
        ...image,
        label: tr.imageLabels[imgIdx] ?? image.label,
      })),
      liveLinks: project.liveLinks.map((link, linkIdx) => ({
        ...link,
        label: tr.liveLabels[linkIdx] ?? link.label,
      })),
      githubLinks: project.githubLinks.map((link, linkIdx) => ({
        ...link,
        label: tr.githubLabels[linkIdx] ?? link.label,
      })),
    };
  });

  const filteredProjects = localizedProjects
    .map((project, originalIndex) => ({ project, originalIndex }))
    .filter(({ project }) => filterMatches(project, activeFilter));

  const inspectedProject =
    inspectedIndex !== null ? localizedProjects[inspectedIndex] : null;

  useEffect(() => {
    if (inspectedIndex === null) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setInspectedIndex(null);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [inspectedIndex]);

  const openModal = (index: number) => {
    setModalImageIndex(0);
    setInspectedIndex(index);
  };

  return (
    <section id="projects" className="border-t border-border/60 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            title={t("projectsTitle")}
            subtitle={t("projectsSubtitle")}
            className="mb-0"
          />

          <div
            role="group"
            aria-label={t("projectsTitle")}
            className="flex flex-wrap gap-2"
          >
            {filterLabels.map((label, index) => (
              <button
                key={label}
                type="button"
                aria-pressed={activeFilter === index}
                onClick={() => setActiveFilter(index)}
                className={cn(
                  "min-h-9 rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                  activeFilter === index
                    ? "border-foreground bg-foreground text-background"
                    : "border-border bg-card text-muted-foreground hover:border-foreground/30 hover:text-foreground"
                )}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-10 space-y-8 sm:mt-12">
          {filteredProjects.map(({ project, originalIndex }) => (
            <ProjectCard
              key={project.id}
              project={project}
              onInspect={() => openModal(originalIndex)}
            />
          ))}
        </div>
      </div>

      {/* High-Resolution Project Details Modal */}
      <AnimatePresence>
        {inspectedProject && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setInspectedIndex(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm sm:p-6"
          >
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.97, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.97, y: 8 }}
              transition={{ duration: 0.25, ease: premiumEase }}
              onClick={(event) => event.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-border bg-card shadow-2xl"
            >
              <div className="sticky top-0 z-20 flex items-center justify-between border-b border-border bg-card/95 px-5 py-4 backdrop-blur-md sm:px-6">
                <div className="flex items-center gap-2 pr-4">
                  {inspectedProject.featured && (
                    <span className="inline-flex items-center gap-1 rounded-full border border-emerald-brand/30 bg-emerald-brand/10 px-2.5 py-0.5 text-xs font-semibold text-emerald-brand">
                      {t("featuredBadge")}
                    </span>
                  )}
                  <span className="font-mono text-xs text-muted-foreground">
                    {inspectedProject.category}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setInspectedIndex(null)}
                  aria-label={t("closeModal")}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-background text-foreground transition-colors hover:bg-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="p-5 sm:p-6">
                <div className="overflow-hidden rounded-xl border border-border bg-surface">
                  <Image
                    src={
                      (inspectedProject.images[modalImageIndex] ??
                        inspectedProject.images[0])?.src ?? ""
                    }
                    alt={inspectedProject.title}
                    width={1600}
                    height={1000}
                    unoptimized
                    priority
                    className="max-h-[28rem] w-full object-contain"
                  />
                </div>

                {inspectedProject.images.length > 1 && (
                  <div className="mt-3 flex flex-wrap gap-2">
                    {inspectedProject.images.map((img, idx) => (
                      <button
                        key={img.label}
                        type="button"
                        onClick={() => setModalImageIndex(idx)}
                        className={cn(
                          "min-h-9 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors",
                          modalImageIndex === idx
                            ? "border-foreground bg-foreground text-background"
                            : "border-border bg-background text-muted-foreground hover:text-foreground"
                        )}
                      >
                        {img.label}
                      </button>
                    ))}
                  </div>
                )}

                <div className="mt-6 space-y-5">
                  <div>
                    <h3
                      id="project-modal-title"
                      className="text-xl font-semibold tracking-tight text-foreground sm:text-2xl"
                    >
                      {inspectedProject.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground sm:text-base">
                      {inspectedProject.description}
                    </p>
                  </div>

                  <div>
                    <h4 className="mb-2.5 font-mono text-xs font-medium uppercase tracking-wider text-muted-foreground">
                      {t("keyHighlights")}
                    </h4>
                    <ul className="space-y-2">
                      {inspectedProject.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm leading-relaxed text-foreground/90"
                        >
                          <CheckCircle2
                            aria-hidden="true"
                            className="mt-0.5 h-4 w-4 shrink-0 text-emerald-brand"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {inspectedProject.tech.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-border/80 bg-surface px-2.5 py-1 font-mono text-xs font-medium text-foreground"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center gap-3 border-t border-border pt-4">
                    {inspectedProject.liveLinks.map((link) => (
                      <a
                        key={link.url}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-10 items-center gap-1.5 rounded-full bg-foreground px-4 py-2 text-xs font-medium text-background transition-colors hover:bg-foreground/90"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                        <span>{link.label}</span>
                        <ArrowUpRight className="h-3.5 w-3.5 opacity-80" />
                      </a>
                    ))}

                    {inspectedProject.githubLinks.map((link) => (
                      <a
                        key={link.url}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-border bg-background px-4 py-2 text-xs font-medium text-foreground transition-colors hover:bg-surface"
                      >
                        <Code2 className="h-3.5 w-3.5" />
                        <span>{link.label}</span>
                        <ArrowUpRight className="h-3.5 w-3.5 opacity-70" />
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
