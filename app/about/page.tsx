"use client";

import React from "react";
import { motion } from "framer-motion";
import { Award, Compass, Eye, Shield, Target, Users } from "lucide-react";
import { useLanguage } from "@/components/layout/LanguageProvider";
import Card, { CardTitle, CardDescription, CardContent } from "@/components/ui/Card";

export default function About() {
  const { dict, language } = useLanguage();

  const values = [
    {
      icon: <Shield className="w-5 h-5 text-brand-gold" />,
      title: dict.about.value1Title,
      text: dict.about.value1Text,
    },
    {
      icon: <Compass className="w-5 h-5 text-brand-gold" />,
      title: dict.about.value2Title,
      text: dict.about.value2Text,
    },
    {
      icon: <Award className="w-5 h-5 text-brand-gold" />,
      title: dict.about.value3Title,
      text: dict.about.value3Text,
    },
    {
      icon: <Target className="w-5 h-5 text-brand-gold" />,
      title: dict.about.value4Title,
      text: dict.about.value4Text,
    },
  ];

  const timeline = [
    {
      year: "2007",
      title: dict.about.timeline2007,
      desc: language === "en" 
        ? "Started as a small local raw honey processing facility in Unjavelampatti, Pollachi, catering to southern districts of Tamil Nadu."
        : "பொள்ளாச்சி, உஞ்சவேலம்பட்டியில் உள்ளூர் அளவில் கச்சாத் தேன் செயலாக்க ஆலையாக சிறிய அளவில் எங்களது பயணம் தொடங்கப்பட்டது.",
    },
    {
      year: "2014",
      title: dict.about.timeline2014,
      desc: language === "en"
        ? "Expanded honey procurement pipelines across Western Ghats forests. Introduced bulk wholesale supply lines for wellness companies and organic stores."
        : "மேற்கு தொடர்ச்சி மலைக் காடுகளில் தேன் கொள்முதல் பாதைகள் விரிவுபடுத்தப்பட்டன. இயற்கை மற்றும் ஆயுர்வேத கடைகளுக்கான மொத்த விநியோக சேவை அறிமுகப்படுத்தப்பட்டது.",
    },
    {
      year: "Present",
      title: dict.about.timelinePresent,
      desc: language === "en"
        ? "A leading regional honey manufacturer, processing 15+ organic products, certified under FSSAI standards, exporting globally with private-label options."
        : "FSSAI மற்றும் ISO தரத்துடன் 15-க்கும் மேற்பட்ட இயற்கை தயாரிப்புகளை உற்பத்தி செய்து, உலகளாவிய அளவில் ஏற்றுமதி செய்யும் முன்னணி நிறுவனமாக வளர்ச்சி பெற்றுள்ளோம்.",
    },
  ];

  const team = [
    {
      name: "S. Palanisamy",
      role: "Founder & Managing Director (Demo)",
      bio: "Nearly 25 years of experience in honey harvesting and traditional apiculture in Pollachi.",
    },
    {
      name: "Dr. R. Shanmugam",
      role: "Head of Quality & Lab Testing (Demo)",
      bio: "Supervises chemical compliance, moisture checking, and adulteration-free certification protocols.",
    },
  ];

  return (
    <div className="pt-28 pb-20 bg-brand-beige/50 dark:bg-brand-dark/20 min-h-screen font-sans">
      {/* Page Header */}
      <section className="container mx-auto px-4 md:px-8 mb-16 text-center max-w-4xl">
        <motion.span
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-xs font-bold text-brand-gold uppercase tracking-widest"
        >
          {language === "en" ? "Our Heritage" : "பாரம்பரியம்"}
        </motion.span>
        <motion.h1
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="font-heading text-4xl sm:text-5xl font-bold text-brand-green dark:text-brand-gold mt-2 mb-4"
        >
          {dict.about.title}
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-base text-muted-foreground leading-relaxed max-w-2xl mx-auto"
        >
          {dict.about.subtitle}
        </motion.p>
      </section>

      {/* Brand Story split details */}
      <section className="container mx-auto px-4 md:px-8 max-w-5xl mb-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6 text-sm leading-relaxed text-muted-foreground"
          >
            <h3 className="font-heading text-2xl font-bold text-brand-green dark:text-brand-gold">
              {language === "en" ? "Deep Roots in Pollachi" : "பொள்ளாச்சியின் பசுமையில் உதித்த கதை"}
            </h3>
            <p>
              {language === "en"
                ? "Nestled in Unjavelampatti, Pollachi — a region famed for its lush coconut groves, fertile farmlands, and proximity to the Western Ghats mountain range — Everest Group of Companies was founded in 2007 with a clear vision: to bring pure, unadulterated honey from forest apiaries straight to consumers."
                : "பசுமையான தென்னந்தோப்புகள், வளமான விவசாய நிலங்கள் மற்றும் மேற்கு தொடர்ச்சி மலையின் அருகாமையில் அமைந்துள்ள பொள்ளாச்சி, உஞ்சவேலம்பட்டியில் 2007 இல் எங்களது நிறுவனம் துவங்கப்பட்டது. காடுகளிலிருந்து பெறப்படும் கலப்படமில்லாத சுத்தமான தேனை வாடிக்கையாளர்களுக்கு நேரடியாக கொண்டு சேர்க்க வேண்டும் என்ற உயரிய நோக்கத்துடன் நாங்கள் செயல்பட்டு வருகிறோம்."}
            </p>
            <p>
              {language === "en"
                ? "What started as a small, local apiary processing raw honey has today grown into a trusted wholesale manufacturer supplying grocers, ayurvedic pharmacies, and export buyers. Over the years, we have expanded our product lines to include rare Kurinji honey, wild forest honey, comb honey, bee pollen, cow ghee, essential oils, and honey-infused foods like honey garlic, amla, and dry fruits."
                : "உள்ளூர் அளவிலான ஒரு தேனீ பண்ணையாகத் தொடங்கப்பட்ட எங்கள் நிறுவனம், இன்று பல சில்லறை விற்பனை சங்கிலிகள், ஆயுர்வேத மருந்தகங்கள் மற்றும் உலகளாவிய ஏற்றுமதியாளர்களுக்கு மொத்தமாக விநியோகம் செய்யும் முன்னணி உற்பத்தியாளராக வளர்ந்துள்ளது. கச்சாத் தேனுடன் உலர் பழங்கள், தேன் நெல்லி, தேன் பூண்டு, பசு நெய், இயற்கை சோப்புகள் ஆகியவற்றை நாங்கள் தயாரித்து வருகிறோம்."}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="rounded-2xl overflow-hidden shadow-xl border border-brand-green/10 max-h-[350px] relative group"
          >
            <img
              src="https://images.unsplash.com/photo-1471193945509-9ad0617afabf?auto=format&fit=crop&q=80&w=800"
              alt="Bee farming in coconut farms"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-brand-green/10" />
          </motion.div>
        </div>
      </section>

      {/* Mission & Vision split Grid */}
      <section className="py-20 bg-brand-green text-brand-beige dark:bg-brand-dark/40 border-y border-brand-green/20 mb-24">
        <div className="container mx-auto px-4 md:px-8 max-w-5xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {/* Mission */}
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="flex flex-col space-y-4 p-6 rounded-2xl bg-brand-beige/5 border border-brand-beige/10"
            >
              <div className="flex items-center space-x-2">
                <Target className="w-6 h-6 text-brand-gold" />
                <h3 className="font-heading text-xl font-bold text-brand-gold">
                  {dict.about.missionTitle}
                </h3>
              </div>
              <p className="font-sans text-xs leading-relaxed opacity-90">
                {dict.about.missionText}
              </p>
            </motion.div>

            {/* Vision */}
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="flex flex-col space-y-4 p-6 rounded-2xl bg-brand-beige/5 border border-brand-beige/10"
            >
              <div className="flex items-center space-x-2">
                <Eye className="w-6 h-6 text-brand-gold" />
                <h3 className="font-heading text-xl font-bold text-brand-gold">
                  {dict.about.visionTitle}
                </h3>
              </div>
              <p className="font-sans text-xs leading-relaxed opacity-90">
                {dict.about.visionText}
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="container mx-auto px-4 md:px-8 max-w-5xl mb-24">
        <div className="text-center mb-12">
          <h2 className="font-heading text-3xl font-bold text-brand-green dark:text-brand-gold">
            {dict.about.valuesTitle}
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((v, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <Card className="h-full p-5 flex flex-col space-y-3">
                <div className="p-2 w-fit bg-brand-green/5 dark:bg-brand-white/5 border border-brand-green/5 rounded-xl">
                  {v.icon}
                </div>
                <CardTitle className="text-base font-bold">{v.title}</CardTitle>
                <CardContent className="text-xs leading-relaxed text-muted-foreground opacity-90 p-0">
                  {v.text}
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Journey Timeline */}
      <section className="py-20 bg-brand-beige/25 dark:bg-brand-dark/15 border-y border-brand-green/5 mb-24">
        <div className="container mx-auto px-4 md:px-8 max-w-4xl">
          <div className="text-center mb-16">
            <h2 className="font-heading text-3xl font-bold text-brand-green dark:text-brand-gold">
              {dict.about.timelineTitle}
            </h2>
          </div>
          
          <div className="relative border-l border-brand-green/20 dark:border-brand-gold/20 pl-8 space-y-12 max-w-2xl mx-auto">
            {timeline.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="relative"
              >
                {/* Year Marker badge */}
                <div className="absolute -left-[45px] top-0 w-8 h-8 rounded-full bg-brand-green dark:bg-brand-gold text-brand-beige dark:text-brand-dark font-sans font-bold text-[10px] flex items-center justify-center border-2 border-brand-beige dark:border-brand-dark shadow-md">
                  {item.year === "Present" ? "NOW" : item.year}
                </div>
                
                <div className="space-y-1.5 pl-2">
                  <h4 className="font-heading text-lg font-bold text-brand-green dark:text-brand-gold">
                    {item.title}
                  </h4>
                  <p className="font-sans text-xs leading-relaxed text-muted-foreground opacity-90">
                    {item.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Management Placeholder Profiles */}
      <section className="container mx-auto px-4 md:px-8 max-w-4xl">
        <div className="text-center mb-12 space-y-2">
          <h2 className="font-heading text-3xl font-bold text-brand-green dark:text-brand-gold">
            {language === "en" ? "Our Leadership" : "தலைமைத்துவம்"}
          </h2>
          <p className="text-xs text-muted-foreground italic">
            Note: These profiles are illustrative placeholders demonstrating executive management roles.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {team.map((member, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <Card className="p-6 flex items-start space-x-4">
                <div className="w-16 h-16 rounded-full bg-brand-green/5 dark:bg-brand-white/5 border border-brand-green/10 flex items-center justify-center shrink-0">
                  <Users className="w-6 h-6 text-brand-gold" />
                </div>
                <div className="space-y-1 text-left">
                  <h4 className="font-heading text-lg font-bold text-brand-green dark:text-brand-gold">
                    {member.name}
                  </h4>
                  <span className="text-xs text-brand-gold font-semibold uppercase tracking-wider block">
                    {member.role}
                  </span>
                  <CardDescription className="text-xs leading-relaxed opacity-85 mt-2">
                    {member.bio}
                  </CardDescription>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
