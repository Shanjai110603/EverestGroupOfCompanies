"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Eye, Sparkles } from "lucide-react";
import { useLanguage } from "../layout/LanguageProvider";
import { productsData } from "@/lib/products-data";
import Carousel from "../ui/Carousel";
import Button from "../ui/Button";
import Dialog from "../ui/Dialog";

export default function FeaturedProducts() {
  const { dict, language } = useLanguage();
  const [selectedProduct, setSelectedProduct] = useState<typeof productsData[0] | null>(null);

  // Filter 4 products to display in the carousel
  const featured = productsData.filter((p) =>
    ["raw-honey", "wild-forest-honey", "organic-honey", "kurinji-honey"].includes(p.id)
  );

  const carouselItems = featured.map((prod) => (
    <div
      key={prod.id}
      className="w-full max-w-lg mx-auto p-6 sm:p-8 rounded-2xl glass-effect border border-brand-green/10 dark:border-brand-gold/15 shadow-xl flex flex-col md:flex-row gap-6 items-center"
    >
      {/* Product Image */}
      <div className="w-40 h-40 sm:w-48 sm:h-48 rounded-xl overflow-hidden relative shrink-0 border border-brand-green/5 dark:border-brand-gold/10">
        <img
          src={prod.image}
          alt={prod.name[language]}
          className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
        />
        {prod.id === "kurinji-honey" && (
          <div className="absolute top-2 left-2 bg-brand-gold text-brand-dark px-2 py-0.5 rounded text-[8px] font-bold uppercase tracking-wider flex items-center">
            <Sparkles className="w-2.5 h-2.5 mr-0.5" /> Rare
          </div>
        )}
      </div>

      {/* Product Details */}
      <div className="flex flex-col text-left space-y-3 flex-1">
        <span className="text-[10px] font-sans font-bold text-brand-gold uppercase tracking-widest">
          {prod.category === "raw" ? "Raw Purity" : prod.category === "forest" ? "Forest Harvest" : "Certified Organic"}
        </span>
        <h3 className="font-heading text-xl sm:text-2xl font-bold text-brand-green dark:text-brand-beige">
          {prod.name[language]}
        </h3>
        <p className="font-sans text-xs leading-relaxed text-muted-foreground opacity-90 line-clamp-3">
          {prod.description[language]}
        </p>

        {/* Action Buttons */}
        <div className="flex items-center space-x-2 pt-2">
          <Button
            variant="gold"
            size="sm"
            onClick={() => setSelectedProduct(prod)}
            className="text-xs px-4 py-2"
          >
            <Eye className="w-3.5 h-3.5 mr-1" />
            Quick View
          </Button>
          <Link href="/products">
            <Button variant="outline" size="sm" className="text-xs px-4 py-2">
              View Catalog
            </Button>
          </Link>
        </div>
      </div>
    </div>
  ));

  return (
    <section className="py-24 bg-brand-beige/25 dark:bg-brand-dark/15 border-b border-brand-green/5">
      <div className="container mx-auto px-4 md:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 max-w-4xl mx-auto">
          <div className="text-left space-y-2">
            <motion.span
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              className="text-xs font-bold text-brand-gold uppercase tracking-wider"
            >
              Customer Favorites
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold text-brand-green dark:text-brand-gold"
            >
              {language === "en" ? "Featured Varieties" : "சிறப்பு தயாரிப்புகள்"}
            </motion.h2>
          </div>
          <Link href="/products" className="group mt-4 md:mt-0 flex items-center text-sm font-bold text-brand-green dark:text-brand-gold hover:text-brand-gold dark:hover:text-brand-beige transition-colors">
            <span>View All Products</span>
            <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* Carousel Container */}
        <div className="max-w-4xl mx-auto">
          <Carousel items={carouselItems} />
        </div>
      </div>

      {/* Quick View Dialog */}
      <Dialog
        isOpen={selectedProduct !== null}
        onClose={() => setSelectedProduct(null)}
        title={selectedProduct?.name[language]}
      >
        {selectedProduct && (
          <div className="flex flex-col md:flex-row gap-6 py-2">
            {/* Image */}
            <div className="w-full md:w-1/2 h-56 rounded-xl overflow-hidden border border-brand-green/10">
              <img
                src={selectedProduct.image}
                alt={selectedProduct.name[language]}
                className="w-full h-full object-cover"
              />
            </div>
            
            {/* Specs & Description */}
            <div className="w-full md:w-1/2 flex flex-col space-y-4">
              <p className="text-xs leading-relaxed text-muted-foreground">
                {selectedProduct.description[language]}
              </p>
              
              <div>
                <h4 className="text-xs font-bold uppercase text-brand-gold tracking-wider mb-2">
                  {dict.products.benefits}
                </h4>
                <ul className="list-disc pl-4 text-[11px] space-y-1 text-muted-foreground">
                  {selectedProduct.benefits[language].map((b, i) => (
                    <li key={i}>{b}</li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="text-xs font-bold uppercase text-brand-gold tracking-wider mb-1.5">
                  {dict.products.packaging}
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  {selectedProduct.packaging[language].map((p, i) => (
                    <span key={i} className="text-[9px] bg-brand-green/5 dark:bg-brand-white/5 border border-brand-green/10 dark:border-brand-beige/10 px-2 py-0.5 rounded-full font-semibold">
                      {p}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-brand-green/5">
                <Link href={`/products?id=${selectedProduct.id}`} onClick={() => setSelectedProduct(null)}>
                  <Button variant="primary" size="sm" className="w-full text-xs">
                    View Specifications & Quote Info
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        )}
      </Dialog>
    </section>
  );
}
