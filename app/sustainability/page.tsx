"use client";

import React from "react";
import { motion } from "framer-motion";
import { Leaf, Sparkles, Shield, Users, HeartHandshake, Recycle } from "lucide-react";
import { useLanguage } from "@/components/layout/LanguageProvider";
import Card, { CardTitle, CardDescription, CardContent } from "@/components/ui/Card";

export default function Sustainability() {
  const { dict, language } = useLanguage();

  const details = [
    {
      icon: <Recycle className="w-6 h-6 text-brand-gold" />,
      title: dict.sustainability.ecoTitle,
      desc: dict.sustainability.ecoDesc,
    },
    {
      icon: <Users className="w-6 h-6 text-brand-gold" />,
      title: dict.sustainability.csrTitle,
      desc: dict.sustainability.csrDesc,
    },
    {
      icon: <HeartHandshake className="w-6 h-6 text-brand-gold" />,
      title: dict.sustainability.sustainHeading,
      desc: dict.sustainability.sustainDesc,
    },
  ];

  return (
    <div className="pt-28 pb-20 bg-brand-beige/50 dark:bg-brand-dark/20 min-h-screen font-sans">
      <div className="container mx-auto px-4 md:px-8 max-w-5xl">
        
        {/* Page Header */}
        <section className="mb-16 text-center max-w-3xl mx-auto">
          <span className="text-xs font-bold text-brand-gold uppercase tracking-widest">
            {language === "en" ? "Ecological Heritage" : "சுற்றுச்சூழல் பாதுகாப்பு"}
          </span>
          <h1 className="font-heading text-4xl sm:text-5xl font-bold text-brand-green dark:text-brand-gold mt-2 mb-4">
            {dict.sustainability.title}
          </h1>
          <p className="text-sm text-muted-foreground leading-relaxed">
            {dict.sustainability.subtitle}
          </p>
        </section>

        {/* Story Section */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20 text-left">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-5 text-sm text-muted-foreground leading-relaxed"
          >
            <h3 className="font-heading text-2xl font-bold text-brand-green dark:text-brand-gold">
              {language === "en" ? "Biodiversity & Pollination" : "பல்லுயிர் மற்றும் மகரந்தச் சேர்க்கை"}
            </h3>
            <p>
              {language === "en"
                ? "At Everest, sustainability is not a marketing term; it is the core of our business model. Honeybees are primary pollinators, essential for sustaining forest ecosystems and local agriculture. By establishing hives near organic pastures and Pollachi's expansive coconut plantations, we support a healthy biospheric circle."
                : "எவரெஸ்ட் நிறுவனத்தில், நிலைத்தன்மை என்பது ஒரு விளம்பர சொல் அல்ல; அது எங்களது வணிகத்தின் அடிப்படை. தேனீக்கள் காடுகளின் சுற்றுச்சூழல் மற்றும் உள்ளூர் விவசாயத்தைப் பாதுகாப்பதில் முக்கிய பங்கு வகிக்கின்றன. பொள்ளாச்சியின் தென்னந்தோப்புகளுக்கு அருகில் தேனீ வளர்ப்பதன் மூலம், பயிர்களின் மகரந்தச் சேர்க்கையை இயற்கையான முறையில் அதிகரிக்க உதவுகிறோம்."}
            </p>
            <p>
              {language === "en"
                ? "We work closely with local farmers, providing training on chemical-free organic farming practices. This ensures our bees forage on pesticide-free blossoms, leading to raw honey of unparalleled purity, while raising crop yields for our farmer partners."
                : "அதிநவீன தொழில்நுட்பத்துடன் இயற்கை விவசாய முறைகளை கடைபிடிக்குமாறு உள்ளூர் விவசாயிகளுக்கு நாங்கள் பயிற்சி வழங்குகிறோம். இதன் மூலம் தேனீக்கள் இரசாயனமற்ற பூக்களில் இருந்து தேனைச் சேகரிக்கின்றன."}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="rounded-2xl overflow-hidden shadow-xl border border-brand-green/10 max-h-[350px]"
          >
            <img
              src="https://images.unsplash.com/photo-1558642452-9d2a7deb7f62?auto=format&fit=crop&q=80&w=800"
              alt="Bees on flowers"
              className="w-full h-full object-cover"
            />
          </motion.div>
        </section>

        {/* Sustainability Cards Grid */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20 text-left">
          {details.map((detail, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
            >
              <Card className="h-full p-6 flex flex-col justify-between">
                <div className="space-y-4">
                  <div className="p-3 bg-brand-green/5 dark:bg-brand-white/5 border border-brand-green/5 rounded-2xl w-fit">
                    {detail.icon}
                  </div>
                  <CardTitle className="text-base font-bold">{detail.title}</CardTitle>
                  <CardDescription className="text-xs leading-relaxed opacity-90">
                    {detail.desc}
                  </CardDescription>
                </div>
              </Card>
            </motion.div>
          ))}
        </section>

        {/* Local Sourcing & Community support */}
        <section className="p-8 sm:p-10 rounded-2xl bg-brand-green text-brand-beige dark:bg-brand-dark/40 border border-brand-green/20 relative overflow-hidden text-center max-w-4xl mx-auto">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-brand-gold/5 rounded-full blur-[80px] pointer-events-none" />
          
          <div className="relative z-10 space-y-4 max-w-2xl mx-auto">
            <Sparkles className="w-8 h-8 text-brand-gold mx-auto animate-pulse" />
            <h3 className="font-heading text-2xl font-bold text-brand-gold">
              {language === "en" ? "Supporting Forest Gatherers" : "காட்டு பழங்குடியினருக்கு ஆதரவு"}
            </h3>
            <p className="font-sans text-xs leading-relaxed opacity-90">
              {language === "en"
                ? "Our wild forest and rock honey are collected by indigenous forest tribes in the Anamalai Hills range near Pollachi. We ensure ethical fair-trade prices, provide safety protective gear, and sponsor hive conservation workshops to ensure a reliable and safe livelihood for tribal families."
                : "பொள்ளாச்சிக்கு அருகில் உள்ள ஆனைமலை காட்டுப்பகுதிகளில் வசிக்கும் பழங்குடியின மக்களால் எங்களது காட்டுத் தேன் சேகரிக்கப்படுகிறது. அவர்களுக்கு நியாயமான விலை, பாதுகாப்பு உபகரணங்கள் மற்றும் தேனீ பாதுகாப்புப் பயிற்சிகளை வழங்குவதன் மூலம் அவர்களின் வாழ்வாதாரத்தை மேம்படுத்துகிறோம்."}
            </p>
          </div>
        </section>

      </div>
    </div>
  );
}
