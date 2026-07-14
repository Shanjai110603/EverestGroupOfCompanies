"use client";

import React, { useState } from "react";
import { motion as m, AnimatePresence as AP } from "framer-motion";
import { Maximize2, X, ChevronLeft, ChevronRight, Image as ImageIcon } from "lucide-react";
import { useLanguage } from "@/components/layout/LanguageProvider";

type GalleryItem = {
  id: string;
  title: { en: string; ta: string };
  category: "farm" | "harvest" | "products" | "factory";
  image: string;
  heightClass: "masonry-item-short" | "masonry-item-medium" | "masonry-item-tall";
};

const galleryItems: GalleryItem[] = [
  {
    id: "img-1",
    title: { en: "Organic Apiculture in Pollachi", ta: "பொள்ளாச்சி இயற்கை தேனீ பண்ணை" },
    category: "farm",
    image: "https://images.unsplash.com/photo-1471193945509-9ad0617afabf?auto=format&fit=crop&q=80&w=800",
    heightClass: "masonry-item-tall",
  },
  {
    id: "img-2",
    title: { en: "Comb Honey Extraction", ta: "தேன்கூடு அறுவடை" },
    category: "harvest",
    image: "https://images.unsplash.com/photo-1587049352851-8d4e89134292?auto=format&fit=crop&q=80&w=800",
    heightClass: "masonry-item-medium",
  },
  {
    id: "img-3",
    title: { en: "Premium Glass Jar Packaging", ta: "பிரீமியம் கண்ணாடி ஜாடி பேக்கேஜிங்" },
    category: "products",
    image: "https://images.unsplash.com/photo-1587049352846-4a222e784d38?auto=format&fit=crop&q=80&w=800",
    heightClass: "masonry-item-short",
  },
  {
    id: "img-4",
    title: { en: "Purity Testing Laboratory", ta: "தூய்மை சோதனை ஆய்வகம்" },
    category: "factory",
    image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=800",
    heightClass: "masonry-item-medium",
  },
  {
    id: "img-5",
    title: { en: "Wild Hives in Western Ghats", ta: "மேற்கு தொடர்ச்சி மலை காட்டு தேன்கூடுகள்" },
    category: "farm",
    image: "https://images.unsplash.com/photo-1596701062351-df5f8af54b85?auto=format&fit=crop&q=80&w=800",
    heightClass: "masonry-item-tall",
  },
  {
    id: "img-6",
    title: { en: "Traditional Honey Collection", ta: "பாரம்பரிய தேன் சேகரிப்பு" },
    category: "harvest",
    image: "https://images.unsplash.com/photo-1473448912268-2022ce9509d8?auto=format&fit=crop&q=80&w=800",
    heightClass: "masonry-item-short",
  },
  {
    id: "img-7",
    title: { en: "Export Drum Preparation", ta: "ஏற்றுமதி பேரல்கள் தயாரிப்பு" },
    category: "factory",
    image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80&w=800",
    heightClass: "masonry-item-medium",
  },
  {
    id: "img-8",
    title: { en: "Raw Honeycomb Close Up", ta: "கச்சா தேன்கூடு நெருக்கமான பார்வை" },
    category: "products",
    image: "https://images.unsplash.com/photo-1558642452-9d2a7deb7f62?auto=format&fit=crop&q=80&w=800",
    heightClass: "masonry-item-tall",
  },
];

export default function Gallery() {
  const { dict, language } = useLanguage();
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredItems = galleryItems.filter(
    (item) => activeCategory === "all" || item.category === activeCategory
  );

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex === null) return;
    setLightboxIndex((lightboxIndex + 1) % filteredItems.length);
  };

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex === null) return;
    setLightboxIndex((lightboxIndex - 1 + filteredItems.length) % filteredItems.length);
  };

  const categories = [
    { id: "all", label: language === "en" ? "All Images" : "அனைத்து படங்கள்" },
    { id: "farm", label: language === "en" ? "Bee Farm" : "தேனீ பண்ணை" },
    { id: "harvest", label: language === "en" ? "Harvesting" : "அறுவடை" },
    { id: "products", label: language === "en" ? "Products" : "தயாரிப்புகள்" },
    { id: "factory", label: language === "en" ? "Factory" : "தொழிற்சாலை" },
  ];

  return (
    <div className="pt-28 pb-20 bg-brand-beige/50 dark:bg-brand-dark/20 min-h-screen font-sans">
      <div className="container mx-auto px-4 md:px-8">
        
        {/* Page Header */}
        <section className="mb-12 text-center max-w-3xl mx-auto">
          <span className="text-xs font-bold text-brand-gold uppercase tracking-widest">
            {language === "en" ? "Visual Heritage" : "புகைப்பட தொகுப்பு"}
          </span>
          <h1 className="font-heading text-4xl sm:text-5xl font-bold text-brand-green dark:text-brand-gold mt-2 mb-4">
            {language === "en" ? "Gallery & Operations" : "பண்ணை மற்றும் ஆலை புகைப்படங்கள்"}
          </h1>
          <p className="text-sm text-muted-foreground leading-relaxed">
            {language === "en"
              ? "Peek into our honey extraction stages, apiaries situated near Pollachi coconut farms, and our sterile processing laboratory."
              : "எங்களது தேன் பிரித்தெடுக்கும் நிலைகள், பொள்ளாச்சி தென்னந்தோப்புக்கு அருகில் உள்ள பண்ணைகள் மற்றும் எங்களது தூய்மையான செயலாக்க ஆய்வகத்தை இங்கே காண்க."}
          </p>
        </section>

        {/* Filter Controls */}
        <div className="flex flex-wrap gap-2.5 items-center justify-center mb-12">
          <ImageIcon className="w-4 h-4 text-brand-gold mr-1" />
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-4.5 py-2 rounded-full text-xs font-semibold font-sans transition-all cursor-pointer ${
                activeCategory === cat.id
                  ? "bg-brand-green text-brand-beige dark:bg-brand-gold dark:text-brand-dark"
                  : "bg-brand-white/80 text-brand-green border border-brand-green/10 hover:bg-brand-green/5 dark:bg-brand-dark/30 dark:text-brand-beige dark:border-brand-beige/10 dark:hover:bg-brand-beige/5"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Pinterest Style Masonry Grid */}
        <div className="masonry-grid max-w-6xl mx-auto">
          <AP>
            {filteredItems.map((item, idx) => (
              <m.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                onClick={() => setLightboxIndex(idx)}
                className={`relative rounded-2xl overflow-hidden shadow-md group cursor-pointer border border-brand-green/5 bg-brand-white dark:bg-brand-dark ${item.heightClass} masonry-item`}
              >
                <img
                  src={item.image}
                  alt={item.title[language]}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                
                {/* Overlay details */}
                <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/80 via-brand-dark/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-5 text-left">
                  <span className="text-[9px] font-bold text-brand-gold uppercase tracking-widest mb-1">
                    {item.category === "farm" ? "Bee Farm" : item.category === "harvest" ? "Organic Harvest" : item.category === "products" ? "Finished Products" : "Processing Plant"}
                  </span>
                  <h4 className="font-heading text-sm font-bold text-brand-beige">
                    {item.title[language]}
                  </h4>
                  <Maximize2 className="w-4 h-4 text-brand-gold absolute top-4 right-4" />
                </div>
              </m.div>
            ))}
          </AP>
        </div>

      </div>

      {/* Lightbox Modal */}
      <AP>
        {lightboxIndex !== null && (
          <m.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxIndex(null)}
            className="fixed inset-0 bg-brand-dark/95 z-50 flex items-center justify-center p-4"
          >
            <button
              onClick={() => setLightboxIndex(null)}
              className="absolute top-6 right-6 p-2 rounded-full bg-brand-white/10 hover:bg-brand-white/20 text-brand-beige transition-colors cursor-pointer"
              aria-label="Close Lightbox"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Left Button */}
            <button
              onClick={handlePrev}
              className="absolute left-6 top-1/2 -translate-y-1/2 p-3 rounded-full bg-brand-white/5 hover:bg-brand-white/10 text-brand-beige transition-colors cursor-pointer z-10"
              aria-label="Previous image"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            {/* Image Box */}
            <m.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: "spring", duration: 0.5 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl max-h-[80vh] flex flex-col items-center"
            >
              <img
                src={filteredItems[lightboxIndex].image}
                alt={filteredItems[lightboxIndex].title[language]}
                className="max-w-full max-h-[70vh] object-contain rounded-xl shadow-2xl border border-brand-white/10"
              />
              <div className="text-center mt-4 text-brand-beige">
                <span className="text-[10px] font-bold text-brand-gold uppercase tracking-wider block mb-1">
                  {filteredItems[lightboxIndex].category.toUpperCase()}
                </span>
                <h3 className="font-heading text-lg font-bold">
                  {filteredItems[lightboxIndex].title[language]}
                </h3>
              </div>
            </m.div>

            {/* Right Button */}
            <button
              onClick={handleNext}
              className="absolute right-6 top-1/2 -translate-y-1/2 p-3 rounded-full bg-brand-white/5 hover:bg-brand-white/10 text-brand-beige transition-colors cursor-pointer z-10"
              aria-label="Next image"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </m.div>
        )}
      </AP>
    </div>
  );
}
