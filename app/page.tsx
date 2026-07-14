"use client";

import React from "react";
import { motion } from "framer-motion";
import { Quote, Star } from "lucide-react";
import { useLanguage } from "@/components/layout/LanguageProvider";
import Hero from "@/components/home/Hero";
import StatsSection from "@/components/home/StatsSection";
import FeaturedProducts from "@/components/home/FeaturedProducts";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import ProcessTimeline from "@/components/home/ProcessTimeline";
import Carousel from "@/components/ui/Carousel";

export default function Home() {
  const { dict, language } = useLanguage();

  // Testimonials placeholder content
  const testimonialItems = [
    {
      name: "Rajesh Kumar",
      role: "Founder, Ayurvedic Nectars Ltd",
      loc: "Chennai, India",
      quote:
        "We have been sourcing raw forest honey and bee pollen from Everest since 2018. Their consistency in laboratory purity and moisture parameters is unmatched. Our Ayurvedic formulations demand the highest purity, and Everest delivers every single time.",
    },
    {
      name: "Emma Watson",
      role: "Sourcing Director, Organic Grocers Group",
      loc: "London, UK",
      quote:
        "As an export buyer, we need strict ISO quality standards and reliable container logistics. Everest has been a phenomenal private-label supplier for our retail honey line. Their packaging and timely shipping via Tuticorin port have been exceptional.",
    },
    {
      name: "Dr. K. Srinivasan",
      role: "Chief Practitioner, Siddha Wellness Center",
      loc: "Coimbatore, India",
      quote:
        "The Kurinji honey supplied by Everest is authentic and of superb therapeutic grade. Sourcing genuine forest honey in bulk is difficult, but their tribal partnerships in the Western Ghats ensure ethically collected, pristine products.",
    },
  ].map((t, i) => (
    <div
      key={i}
      className="w-full max-w-2xl mx-auto p-8 rounded-2xl glass-effect border border-brand-green/10 dark:border-brand-gold/15 shadow-xl flex flex-col items-center text-center space-y-4"
    >
      <Quote className="w-10 h-10 text-brand-gold opacity-80" />
      <p className="font-sans text-sm sm:text-base italic leading-relaxed text-foreground max-w-xl">
        &quot;{t.quote}&quot;
      </p>
      
      {/* Stars */}
      <div className="flex space-x-1 justify-center">
        {[...Array(5)].map((_, idx) => (
          <Star key={idx} className="w-4 h-4 fill-brand-gold text-brand-gold" />
        ))}
      </div>

      <div className="pt-2">
        <h4 className="font-heading text-base font-bold text-brand-green dark:text-brand-gold">
          {t.name}
        </h4>
        <span className="text-xs text-muted-foreground">
          {t.role} &bull; {t.loc}
        </span>
      </div>
    </div>
  ));

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <Hero />

      {/* Stats Counter Section */}
      <StatsSection />

      {/* Featured Products Carousel */}
      <FeaturedProducts />

      {/* Why Choose Us */}
      <WhyChooseUs />

      {/* Manufacturing Process Timeline */}
      <ProcessTimeline />

      {/* Testimonials */}
      <section className="py-24 bg-brand-beige/40 dark:bg-brand-dark/20 border-t border-brand-green/5 relative">
        <div className="container mx-auto px-4 md:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-2">
            <span className="text-xs font-bold text-brand-gold uppercase tracking-wider">
              {language === "en" ? "Partner Feedback" : "நம்பிக்கை வரிகள்"}
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold text-brand-green dark:text-brand-gold">
              {language === "en" ? "What Our Clients Say" : "வாடிக்கையாளர் கருத்துகள்"}
            </h2>
            <p className="text-[11px] text-muted-foreground italic pt-1">
              Note: The reviews below are illustrative examples demonstrating client feedback for our wholesale honey exports.
            </p>
          </div>

          <div className="max-w-3xl mx-auto">
            <Carousel items={testimonialItems} />
          </div>
        </div>
      </section>
    </div>
  );
}
