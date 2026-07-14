"use client";

import React, { useEffect, useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { useLanguage } from "../layout/LanguageProvider";

type CounterProps = {
  value: number;
  suffix?: string;
  duration?: number;
};

function AnimatedCounter({ value, suffix = "", duration = 2 }: CounterProps) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  useEffect(() => {
    if (!isInView) return;

    let start = 0;
    const end = value;
    if (start === end) return;

    // Total iterations based on refresh rate (~60fps)
    const totalMiliseconds = duration * 1000;
    const frameRate = 1000 / 60;
    const totalFrames = Math.round(totalMiliseconds / frameRate);
    let currentFrame = 0;

    const counter = setInterval(() => {
      currentFrame++;
      const progress = currentFrame / totalFrames;
      // Ease out quad
      const easedProgress = progress * (2 - progress);
      const currentVal = Math.round(easedProgress * (end - start) + start);

      setCount(currentVal);

      if (currentFrame >= totalFrames) {
        clearInterval(counter);
        setCount(end);
      }
    }, frameRate);

    return () => clearInterval(counter);
  }, [isInView, value, duration]);

  return (
    <span ref={ref} className="font-heading font-bold text-4xl sm:text-5xl md:text-6xl text-brand-gold">
      {count}
      {suffix}
    </span>
  );
}

export default function StatsSection() {
  const { dict } = useLanguage();

  const stats = [
    {
      element: <AnimatedCounter value={15} suffix="+" />,
      label: dict.stats.productsCount,
      sub: dict.stats.productsSub,
    },
    {
      element: <AnimatedCounter value={100} suffix="%" />,
      label: dict.stats.purityCount,
      sub: dict.stats.puritySub,
    },
    {
      element: <AnimatedCounter value={2007} suffix="" duration={2.5} />,
      label: dict.stats.sinceCount,
      sub: dict.stats.sinceSub,
    },
    {
      element: <div className="font-heading font-bold text-4xl sm:text-5xl md:text-6xl text-brand-gold">Export</div>,
      label: dict.stats.qualityCount,
      sub: dict.stats.qualitySub,
    },
  ];

  return (
    <section className="py-16 bg-brand-green text-brand-beige dark:bg-brand-dark/40 border-y border-brand-green/20 relative overflow-hidden">
      {/* Background radial glow */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-80 h-80 bg-brand-gold/5 rounded-full blur-[80px] pointer-events-none" />

      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
          {stats.map((stat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="flex flex-col items-center text-center space-y-2 p-4 rounded-2xl bg-brand-beige/5 border border-brand-beige/5 hover:border-brand-gold/10 transition-colors"
            >
              {stat.element}
              <h4 className="font-sans font-bold text-sm sm:text-base tracking-wide text-brand-beige pt-1">
                {stat.label}
              </h4>
              <p className="font-sans text-xs text-brand-beige/70 leading-relaxed max-w-[200px]">
                {stat.sub}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
