"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Check, Copy, Mail } from "lucide-react";
import SectionHeading from "@/components/shared/SectionHeading";
import { Button } from "@/components/ui/button";
import { socials } from "@/data/socials";
import { reducedMotionVariants, revealVariants, revealViewport } from "@/lib/motion";
import { useLanguage } from "@/lib/i18n";

const EMAIL_ADDRESS = "zacharia.rifqi.dheanova@gmail.com";

export default function Contact() {
  const shouldReduceMotion = useReducedMotion();
  const { t } = useLanguage();
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL_ADDRESS);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback: mailto remains directly accessible
    }
  };

  return (
    <section id="contact" className="border-t border-border/60 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <motion.div
          initial="hidden"
          whileInView="visible"
          variants={shouldReduceMotion ? reducedMotionVariants : revealVariants}
          viewport={revealViewport}
          className="rounded-3xl border border-border bg-card p-8 shadow-xs sm:p-12 lg:p-14"
        >
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <SectionHeading
                title={t("contactTitle")}
                subtitle={t("contactSubtitle")}
                className="mb-6"
              />

              <p className="inline-flex items-center gap-2 text-sm text-muted-foreground">
                <span
                  aria-hidden="true"
                  className="h-2 w-2 rounded-full bg-emerald-brand"
                />
                <span>{t("availability")}</span>
              </p>
            </div>

            <div className="flex flex-col gap-4 lg:col-span-5 lg:items-end">
              <div className="flex w-full flex-col gap-3 sm:flex-row lg:justify-end">
                <a
                  href={`mailto:${EMAIL_ADDRESS}`}
                  className="w-full sm:w-auto"
                >
                  <Button
                    size="lg"
                    className="h-11 w-full rounded-full px-7 text-sm font-medium sm:w-auto"
                  >
                    <Mail className="mr-2 h-4 w-4" />
                    <span>{t("getInTouch")}</span>
                    <ArrowUpRight className="ml-1.5 h-4 w-4" />
                  </Button>
                </a>

                <Button
                  type="button"
                  size="lg"
                  variant="outline"
                  onClick={handleCopyEmail}
                  className="h-11 w-full rounded-full px-6 text-sm font-medium sm:w-auto"
                >
                  {copied ? (
                    <>
                      <Check className="mr-2 h-4 w-4 text-emerald-brand" />
                      <span>{t("emailCopied")}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="mr-2 h-4 w-4" />
                      <span>{t("copyEmail")}</span>
                    </>
                  )}
                </Button>
              </div>

              <a
                href={`mailto:${EMAIL_ADDRESS}`}
                className="font-mono text-xs text-muted-foreground underline-offset-4 hover:text-foreground hover:underline sm:text-sm"
              >
                {EMAIL_ADDRESS}
              </a>

              <div className="flex flex-wrap items-center gap-5 pt-2">
                {socials.map((social) => (
                  <a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-1 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
                  >
                    <span>{social.name}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 opacity-60 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
