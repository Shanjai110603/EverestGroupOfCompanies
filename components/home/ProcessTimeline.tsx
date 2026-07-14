"use client";

import React from "react";
import { motion } from "framer-motion";
import { Flower, Filter, ClipboardCheck, PackageOpen, Truck } from "lucide-react";
import { useLanguage } from "../layout/LanguageProvider";

export default function ProcessTimeline() {
  const { dict, language } = useLanguage();

  const steps = [
    {
      icon: <Flower className="w-6 h-6 text-brand-beige dark:text-brand-dark" />,
      title: dict.process.step1Title,
      desc: dict.process.step1Desc,
    },
    {
      icon: <Filter className="w-6 h-6 text-brand-beige dark:text-brand-dark" />,
      title: dict.process.step2Title,
      desc: dict.process.step2Desc,
    },
    {
      icon: <ClipboardCheck className="w-6 h-6 text-brand-beige dark:text-brand-dark" />,
      title: dict.process.step3Title,
      desc: dict.process.step3Desc,
    },
    {
      icon: <PackageOpen className="w-6 h-6 text-brand-beige dark:text-brand-dark" />,
      title: dict.process.step4Title,
      desc: dict.process.step4Desc,
    },
    {
      icon: <Truck className="w-6 h-6 text-brand-beige dark:text-brand-dark" />,
      title: dict.process.step5Title,
      desc: dict.process.step5Desc,
    },
  ];

  return (
    <section className="py-24 bg-brand-beige dark:bg-brand-dark relative overflow-hidden">
      {/* Subtle backdrop glows */}
      <div className="absolute top-1/3 right-10 w-96 h-96 bg-brand-green/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-10 w-96 h-96 bg-brand-gold/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="container mx-auto px-4 md:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold text-brand-green dark:text-brand-gold mb-4"
          >
            {dict.process.title}
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-sans text-sm sm:text-base text-muted-foreground opacity-90 leading-relaxed"
          >
            {dict.process.subtitle}
          </motion.p>
        </div>

        {/* Timeline Path */}
        <div className="relative max-w-4xl mx-auto">
          {/* Vertical Line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-[2px] bg-brand-green/10 dark:bg-brand-gold/15 -translate-x-1/2" />

          {/* Steps List */}
          <div className="space-y-12 md:space-y-20">
            {steps.map((step, idx) => {
              const isEven = idx % 2 === 0;
              return (
                <div
                  key={idx}
                  className={`relative flex flex-col md:flex-row items-start md:items-center ${
                    isEven ? "md:flex-row-reverse" : ""
                  }`}
                >
                  {/* Timeline Badge (Circle) */}
                  <div className="absolute left-4 md:left-1/2 top-1 md:top-1/2 -translate-y-1/2 -translate-x-1/2 z-10">
                    <motion.div
                      initial={{ scale: 0.8, opacity: 0 }}
                      whileInView={{ scale: 1, opacity: 1 }}
                      viewport={{ once: true, margin: "-100px" }}
                      className="w-10 h-10 rounded-full bg-brand-green dark:bg-brand-gold flex items-center justify-center shadow-lg border-2 border-brand-beige dark:border-brand-dark"
                    >
                      {step.icon}
                    </motion.div>
                  </div>

                  {/* Step Card Content */}
                  <div className="w-full md:w-1/2 pl-12 md:pl-0 md:px-10">
                    <motion.div
                      initial={{ opacity: 0, x: isEven ? 40 : -40 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, margin: "-100px" }}
                      transition={{ duration: 0.6, type: "spring", stiffness: 100 }}
                      className="p-6 rounded-2xl bg-card-bg border border-card-border shadow-sm flex flex-col space-y-2 relative"
                    >
                      {/* Step Number Tag */}
                      <span className="text-[10px] font-sans font-bold text-brand-gold uppercase tracking-wider">
                        {language === "en" ? `Step 0${idx + 1}` : `படி 0${idx + 1}`}
                      </span>
                      <h4 className="font-heading text-lg font-bold text-brand-green dark:text-brand-gold">
                        {step.title}
                      </h4>
                      <p className="font-sans text-xs leading-relaxed text-muted-foreground opacity-90">
                        {step.desc}
                      </p>
                    </motion.div>
                  </div>

                  {/* Empty space for grid balancing on large screens */}
                  <div className="hidden md:block w-1/2" />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
