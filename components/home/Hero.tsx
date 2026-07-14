"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles, ChevronDown } from "lucide-react";
import Button from "../ui/Button";
import { useLanguage } from "../layout/LanguageProvider";

export default function Hero() {
  const { dict, language } = useLanguage();

  return (
    <section className="relative min-h-[95vh] flex items-center justify-center overflow-hidden bg-brand-beige py-24 dark:bg-brand-dark transition-all">
      {/* Background Graphic Patterns */}
      <div className="absolute inset-0 z-0 opacity-15 dark:opacity-5 pointer-events-none">
        <svg className="w-full h-full honeycomb-svg" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="honeycomb" width="56" height="97" patternUnits="userSpaceOnUse" patternTransform="scale(1)">
              <path d="M28 0 L56 16.16 L56 48.48 L28 64.64 L0 48.48 L0 16.16 Z" fill="none" strokeWidth="1" />
              <path d="M28 97 L56 80.84 L56 48.52 L28 32.36 L0 48.52 L0 80.84 Z" fill="none" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#honeycomb)" />
        </svg>
      </div>

      {/* Radial Premium Glow backdrop */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-brand-gold/15 dark:bg-brand-gold/5 rounded-full blur-[100px] pointer-events-none z-0" />
      <div className="absolute bottom-10 left-10 w-[300px] h-[300px] bg-brand-green/10 dark:bg-brand-green/5 rounded-full blur-[80px] pointer-events-none z-0" />

      {/* Content Container */}
      <div className="container mx-auto px-4 md:px-8 relative z-10 text-center max-w-5xl">
        {/* Subtle Badge */}
        <motion.div
          initial={{ opacity: 0, y: -15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center space-x-1.5 px-4 py-1.5 rounded-full bg-brand-green/5 border border-brand-green/15 text-brand-green dark:bg-brand-gold/10 dark:border-brand-gold/20 dark:text-brand-gold mb-6"
        >
          <Sparkles className="w-4 h-4" />
          <span className="text-[10px] uppercase tracking-wider font-bold font-sans">
            {dict.hero.conceptNote}
          </span>
        </motion.div>

        {/* Tagline / Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="font-heading text-4xl sm:text-5xl md:text-7xl font-bold tracking-tight leading-[1.1] mb-6 text-brand-green dark:text-brand-beige"
        >
          {language === "en" ? (
            <>
              Pure Honey. <br className="hidden md:inline" />
              <span className="text-brand-gold italic font-medium">Naturally Harvested.</span> <br />
              Trusted Quality.
            </>
          ) : (
            <>
              தூய தேன். <br />
              <span className="text-brand-gold italic font-medium">இயற்கையாய் அறுவடை செய்யப்பட்டது.</span> <br />
              நம்பகமான தரம்.
            </>
          )}
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="text-base sm:text-lg md:text-xl font-sans text-muted-foreground opacity-90 max-w-3xl mx-auto leading-relaxed mb-10"
        >
          {dict.hero.subheadline}
        </motion.p>

        {/* CTA Actions */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.45 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Link href="/products" className="w-full sm:w-auto">
            <Button variant="primary" size="lg" className="w-full sm:w-auto flex items-center justify-center space-x-2">
              <span>{dict.hero.explore}</span>
              <ArrowRight className="w-4 h-4 ml-1" />
            </Button>
          </Link>
          <Link href="/wholesale" className="w-full sm:w-auto">
            <Button variant="outline" size="lg" className="w-full sm:w-auto">
              {dict.hero.wholesaleCTA}
            </Button>
          </Link>
        </motion.div>
      </div>

      {/* Floating Scroll Indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center">
        <motion.span
          animate={{ y: [0, 5, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
          className="text-[10px] text-muted-foreground font-sans font-bold uppercase tracking-widest mb-1.5 opacity-80"
        >
          Scroll
        </motion.span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
          className="p-1 rounded-full border border-brand-green/20 dark:border-brand-beige/25"
        >
          <ChevronDown className="w-4 h-4 text-brand-gold" />
        </motion.div>
      </div>
    </section>
  );
}
