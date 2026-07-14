"use client";

import React from "react";
import { motion } from "framer-motion";
import { Leaf, Compass, ShieldCheck, PackageCheck } from "lucide-react";
import { useLanguage } from "../layout/LanguageProvider";
import Card, { CardTitle, CardDescription } from "../ui/Card";

export default function WhyChooseUs() {
  const { dict } = useLanguage();

  const cards = [
    {
      icon: <Leaf className="w-8 h-8 text-brand-gold" />,
      title: dict.whyChooseUs.card1Title,
      desc: dict.whyChooseUs.card1Desc,
    },
    {
      icon: <Compass className="w-8 h-8 text-brand-gold" />,
      title: dict.whyChooseUs.card2Title,
      desc: dict.whyChooseUs.card2Desc,
    },
    {
      icon: <ShieldCheck className="w-8 h-8 text-brand-gold" />,
      title: dict.whyChooseUs.card3Title,
      desc: dict.whyChooseUs.card3Desc,
    },
    {
      icon: <PackageCheck className="w-8 h-8 text-brand-gold" />,
      title: dict.whyChooseUs.card4Title,
      desc: dict.whyChooseUs.card4Desc,
    },
  ];

  return (
    <section className="py-24 bg-brand-beige/40 dark:bg-brand-dark/20 relative">
      <div className="container mx-auto px-4 md:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold text-brand-green dark:text-brand-gold mb-4"
          >
            {dict.whyChooseUs.title}
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-sans text-sm sm:text-base text-muted-foreground opacity-90 leading-relaxed"
          >
            {dict.whyChooseUs.subtitle}
          </motion.p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {cards.map((card, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
            >
              <Card className="h-full flex flex-col items-start text-left p-6 sm:p-8">
                <div className="p-3 bg-brand-green/5 dark:bg-brand-white/5 border border-brand-green/5 dark:border-brand-gold/10 rounded-2xl mb-6 shadow-sm">
                  {card.icon}
                </div>
                <CardTitle className="mb-3 text-lg font-bold">
                  {card.title}
                </CardTitle>
                <CardDescription className="text-xs leading-relaxed opacity-85">
                  {card.desc}
                </CardDescription>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
