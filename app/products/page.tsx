"use client";

import React, { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Search, SlidersHorizontal, Eye, BarChart3, Plus, X, Check, FileSpreadsheet, Sparkles } from "lucide-react";
import { useLanguage } from "@/components/layout/LanguageProvider";
import { productsData, Product } from "@/lib/products-data";
import Card, { CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import Dialog from "@/components/ui/Dialog";

function ProductsContent() {
  const { dict, language } = useLanguage();
  const searchParams = useSearchParams();
  
  // Search & Filter state
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<string>("all");
  
  // Modals state
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [compareList, setCompareList] = useState<Product[]>([]);
  const [compareOpen, setCompareOpen] = useState(false);
  const [quoteSuccess, setQuoteSuccess] = useState(false);
  
  // Load search from URL queries
  useEffect(() => {
    const query = searchParams.get("q");
    const id = searchParams.get("id");
    if (query) {
      setSearchQuery(query);
    }
    if (id) {
      const prod = productsData.find((p) => p.id === id);
      if (prod) setSelectedProduct(prod);
    }
  }, [searchParams]);

  // Handle comparison check
  const handleCompareCheck = (product: Product) => {
    setCompareList((prev) => {
      const exists = prev.find((p) => p.id === product.id);
      if (exists) {
        return prev.filter((p) => p.id !== product.id);
      }
      if (prev.length >= 3) {
        alert(dict.products.maxCompare);
        return prev;
      }
      return [...prev, product];
    });
  };

  // Filter products logic
  const filteredProducts = productsData.filter((prod) => {
    const matchesSearch =
      prod.name[language].toLowerCase().includes(searchQuery.toLowerCase()) ||
      prod.description[language].toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesCategory =
      activeCategory === "all" || prod.category === activeCategory;
      
    return matchesSearch && matchesCategory;
  });

  const categories = [
    { id: "all", label: dict.products.filterAll },
    { id: "raw", label: dict.products.filterRaw },
    { id: "forest", label: dict.products.filterForest },
    { id: "organic", label: dict.products.filterOrganic },
    { id: "ghee", label: dict.products.filterGhee },
    { id: "special", label: dict.products.filterSpecial },
  ];

  return (
    <div className="pt-28 pb-20 bg-brand-beige/50 dark:bg-brand-dark/20 min-h-screen font-sans">
      <div className="container mx-auto px-4 md:px-8">
        
        {/* Page Header */}
        <section className="mb-12 text-center max-w-3xl mx-auto">
          <span className="text-xs font-bold text-brand-gold uppercase tracking-widest">
            {language === "en" ? "Purity Verified Range" : "சான்றளிக்கப்பட்ட வகைகள்"}
          </span>
          <h1 className="font-heading text-4xl sm:text-5xl font-bold text-brand-green dark:text-brand-gold mt-2 mb-4">
            {dict.products.title}
          </h1>
          <p className="text-sm text-muted-foreground leading-relaxed">
            {dict.products.subtitle}
          </p>
        </section>

        {/* Search & Filter Controls */}
        <section className="mb-12 max-w-5xl mx-auto space-y-6">
          <div className="flex flex-col md:flex-row gap-4">
            {/* Search Input */}
            <div className="relative flex-1">
              <input
                type="text"
                placeholder={dict.products.searchPlaceholder}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full px-5 py-3 rounded-full border border-brand-green/20 dark:border-brand-gold/20 bg-brand-white dark:bg-brand-dark/40 focus:outline-none focus:ring-2 focus:ring-brand-gold text-foreground pl-12 shadow-sm text-sm"
              />
              <Search className="absolute left-4.5 top-1/2 -translate-y-1/2 text-brand-gold w-4.5 h-4.5" />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="absolute right-4 top-1/2 -translate-y-1/2 p-1 hover:bg-brand-green/5 text-muted-foreground rounded-full"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Category selection */}
            <div className="flex flex-wrap gap-2 items-center justify-center">
              <SlidersHorizontal className="w-4 h-4 text-brand-gold mr-1 hidden md:block" />
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`px-4 py-2 rounded-full text-xs font-semibold font-sans transition-all cursor-pointer ${
                    activeCategory === cat.id
                      ? "bg-brand-green text-brand-beige dark:bg-brand-gold dark:text-brand-dark"
                      : "bg-brand-white/80 text-brand-green border border-brand-green/10 hover:bg-brand-green/5 dark:bg-brand-dark/30 dark:text-brand-beige dark:border-brand-beige/10 dark:hover:bg-brand-beige/5"
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Products Grid */}
        <section className="max-w-7xl mx-auto">
          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredProducts.map((prod) => {
                const isCompared = compareList.some((p) => p.id === prod.id);
                return (
                  <motion.div
                    layout
                    key={prod.id}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.4 }}
                  >
                    <Card className="h-full flex flex-col justify-between p-5 relative overflow-hidden group">
                      <div>
                        {/* Image banner */}
                        <div className="w-full h-48 rounded-xl overflow-hidden relative border border-brand-green/5 dark:border-brand-gold/10 mb-4 bg-brand-green/5">
                          <img
                            src={prod.image}
                            alt={prod.name[language]}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                          {prod.id === "kurinji-honey" && (
                            <div className="absolute top-2 left-2 bg-brand-gold text-brand-dark px-2 py-0.5 rounded text-[8px] font-bold uppercase tracking-wider flex items-center shadow">
                              <Sparkles className="w-2.5 h-2.5 mr-0.5" /> Rare
                            </div>
                          )}
                        </div>

                        {/* Text values */}
                        <div className="space-y-2 text-left">
                          <span className="text-[10px] font-bold text-brand-gold uppercase tracking-wider block">
                            {prod.category === "raw" ? "Raw Purity" : prod.category === "forest" ? "Forest" : prod.category === "ghee" ? "Curd churned" : "Infused / Organic"}
                          </span>
                          <CardTitle className="text-lg font-bold">
                            {prod.name[language]}
                          </CardTitle>
                          <CardDescription className="text-xs leading-relaxed opacity-95 line-clamp-3">
                            {prod.description[language]}
                          </CardDescription>

                          {/* Packing tags */}
                          <div className="flex flex-wrap gap-1 pt-2">
                            {prod.packaging[language].slice(0, 3).map((pack, idx) => (
                              <span
                                key={idx}
                                className="text-[8px] px-2 py-0.5 bg-brand-green/5 dark:bg-brand-white/5 border border-brand-green/10 dark:border-brand-beige/10 rounded font-sans text-muted-foreground"
                              >
                                {pack}
                              </span>
                            ))}
                            {prod.packaging[language].length > 3 && (
                              <span className="text-[8px] px-1.5 py-0.5 text-brand-gold font-bold font-sans">
                                +More
                              </span>
                            )}
                          </div>
                        </div>
                      </div>

                      {/* Card Footer Actions */}
                      <CardFooter className="mt-5 pt-3 flex items-center justify-between border-t border-brand-green/5">
                        {/* Compare checkbox */}
                        <label className="flex items-center space-x-1.5 text-xs text-muted-foreground select-none cursor-pointer">
                          <input
                            type="checkbox"
                            checked={isCompared}
                            onChange={() => handleCompareCheck(prod)}
                            className="w-3.5 h-3.5 accent-brand-gold rounded border-brand-green/20"
                          />
                          <span>Compare</span>
                        </label>

                        {/* Dialog triggers */}
                        <div className="flex items-center space-x-1.5">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => setSelectedProduct(prod)}
                            className="p-2 rounded-full"
                            title="Quick View"
                          >
                            <Eye className="w-4 h-4 text-brand-green dark:text-brand-gold" />
                          </Button>
                          <Button
                            variant="gold"
                            size="sm"
                            onClick={() => {
                              setSelectedProduct(prod);
                            }}
                            className="text-xs px-3.5 py-1.5"
                          >
                            Quote
                          </Button>
                        </div>
                      </CardFooter>
                    </Card>
                  </motion.div>
                );
              })}
            </div>
          ) : (
            <div className="text-center p-20 bg-brand-white/30 dark:bg-brand-dark/20 rounded-3xl border border-brand-green/10">
              <p className="text-muted-foreground">
                No products match your active search terms. Try adjusting filters or keywords.
              </p>
            </div>
          )}
        </section>

        {/* Bottom Floating Comparison Drawer */}
        <AnimatePresence>
          {compareList.length > 0 && (
            <motion.div
              initial={{ y: 80, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 80, opacity: 0 }}
              className="fixed bottom-6 left-6 right-6 md:left-1/2 md:-translate-x-1/2 md:max-w-2xl bg-brand-green text-brand-beige dark:bg-brand-dark border border-brand-gold/20 rounded-2xl p-4 shadow-2xl z-30 flex items-center justify-between"
            >
              <div className="flex items-center space-x-4">
                <BarChart3 className="w-5 h-5 text-brand-gold hidden sm:block" />
                <div className="flex flex-col text-left">
                  <span className="text-xs font-bold text-brand-gold uppercase tracking-wider">
                    Product Comparison
                  </span>
                  <span className="text-[10px] opacity-80 font-sans">
                    {compareList.length} of 3 selected
                  </span>
                </div>
                
                {/* Product thumbnail text pills */}
                <div className="hidden sm:flex items-center space-x-1.5 pl-4 border-l border-brand-beige/10">
                  {compareList.map((p) => (
                    <div
                      key={p.id}
                      className="text-[9px] bg-brand-beige/10 border border-brand-beige/10 rounded-full px-2.5 py-1 flex items-center space-x-1"
                    >
                      <span className="truncate max-w-[80px]">{p.name[language]}</span>
                      <button
                        onClick={() => handleCompareCheck(p)}
                        className="text-brand-gold hover:text-brand-beige ml-1"
                      >
                        <X className="w-2.5 h-2.5" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex items-center space-x-2">
                <button
                  onClick={() => setCompareList([])}
                  className="px-3 py-1.5 text-[10px] font-bold text-brand-beige/80 hover:text-brand-beige uppercase font-sans cursor-pointer"
                >
                  Clear All
                </button>
                <Button
                  variant="gold"
                  size="sm"
                  onClick={() => setCompareOpen(true)}
                  className="text-xs py-2 px-4 shadow"
                >
                  Compare Now ({compareList.length})
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Detailed Product Specifications & Quote Request Modal */}
        <Dialog
          isOpen={selectedProduct !== null}
          onClose={() => {
            setSelectedProduct(null);
            setQuoteSuccess(false);
          }}
          title={selectedProduct?.name[language]}
          size="lg"
        >
          {selectedProduct && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 py-2">
              {/* Product Specifications */}
              <div className="space-y-6 text-left border-b lg:border-b-0 lg:border-r border-brand-green/5 dark:border-brand-gold/10 pb-6 lg:pb-0 lg:pr-8">
                <div>
                  <h4 className="text-xs font-bold uppercase text-brand-gold tracking-wider mb-2">
                    {language === "en" ? "Description" : "விளக்கம்"}
                  </h4>
                  <p className="text-xs leading-relaxed text-muted-foreground">
                    {selectedProduct.description[language]}
                  </p>
                </div>

                {/* Specs Table */}
                <div>
                  <h4 className="text-xs font-bold uppercase text-brand-gold tracking-wider mb-2">
                    {dict.products.specificationsTitle}
                  </h4>
                  <div className="border border-brand-green/10 dark:border-brand-gold/15 rounded-xl overflow-hidden text-[11px] font-sans">
                    <div className="grid grid-cols-2 bg-brand-green/5 dark:bg-brand-white/5 border-b border-brand-green/10 p-2 font-semibold">
                      <div>Parameter</div>
                      <div>Standard Value</div>
                    </div>
                    <div className="grid grid-cols-2 border-b border-brand-green/5 p-2">
                      <div className="text-muted-foreground">{dict.products.moisture}</div>
                      <div className="font-medium">{selectedProduct.specs.moisture}</div>
                    </div>
                    <div className="grid grid-cols-2 border-b border-brand-green/5 p-2">
                      <div className="text-muted-foreground">{dict.products.color}</div>
                      <div className="font-medium">{selectedProduct.specs.color}</div>
                    </div>
                    <div className="grid grid-cols-2 border-b border-brand-green/5 p-2">
                      <div className="text-muted-foreground">{dict.products.shelfLife}</div>
                      <div className="font-medium">{selectedProduct.specs.shelfLife}</div>
                    </div>
                    <div className="grid grid-cols-2 p-2">
                      <div className="text-muted-foreground">Purity Grade</div>
                      <div className="font-medium text-brand-green dark:text-brand-gold">{selectedProduct.specs.purity}</div>
                    </div>
                  </div>
                </div>

                <div>
                  <h4 className="text-xs font-bold uppercase text-brand-gold tracking-wider mb-2">
                    {dict.products.benefits}
                  </h4>
                  <ul className="list-disc pl-4 text-xs space-y-1.5 text-muted-foreground leading-relaxed">
                    {selectedProduct.benefits[language].map((b, i) => (
                      <li key={i}>{b}</li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Quote Request Form */}
              <div className="space-y-4 text-left">
                <h4 className="font-heading text-lg font-bold text-brand-green dark:text-brand-gold">
                  {language === "en" ? "Request Bulk Quote" : "மொத்த விற்பனைக்கான விலை கேட்க"}
                </h4>
                <p className="text-xs text-muted-foreground">
                  Interested in sourcing {selectedProduct.name[language]} in bulk? Fill out the details below to receive test reports and commercial quotes.
                </p>

                {!quoteSuccess ? (
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      setQuoteSuccess(true);
                    }}
                    className="space-y-3 pt-2"
                  >
                    <div>
                      <label className="text-[10px] font-bold text-muted-foreground block mb-1">Company Email</label>
                      <input
                        type="email"
                        required
                        placeholder="buyer@company.com"
                        className="w-full px-4 py-2.5 rounded-xl border border-brand-green/20 dark:border-brand-gold/20 bg-brand-white/40 dark:bg-brand-dark/40 focus:outline-none focus:ring-1 focus:ring-brand-gold text-xs"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="text-[10px] font-bold text-muted-foreground block mb-1">Estimated Qty (Kgs)</label>
                        <input
                          type="number"
                          required
                          placeholder="e.g. 500"
                          className="w-full px-4 py-2.5 rounded-xl border border-brand-green/20 dark:border-brand-gold/20 bg-brand-white/40 dark:bg-brand-dark/40 focus:outline-none focus:ring-1 focus:ring-brand-gold text-xs"
                        />
                      </div>
                      <div>
                        <label className="text-[10px] font-bold text-muted-foreground block mb-1">Target Delivery Location</label>
                        <input
                          type="text"
                          placeholder="e.g. Chennai / Export"
                          className="w-full px-4 py-2.5 rounded-xl border border-brand-green/20 dark:border-brand-gold/20 bg-brand-white/40 dark:bg-brand-dark/40 focus:outline-none focus:ring-1 focus:ring-brand-gold text-xs"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="text-[10px] font-bold text-muted-foreground block mb-1">Notes / Special Packaging Requirements</label>
                      <textarea
                        rows={3}
                        placeholder="e.g. Custom 250g jar labeling, raw state filtration specifications..."
                        className="w-full px-4 py-2.5 rounded-xl border border-brand-green/20 dark:border-brand-gold/20 bg-brand-white/40 dark:bg-brand-dark/40 focus:outline-none focus:ring-1 focus:ring-brand-gold text-xs resize-none"
                      />
                    </div>
                    <Button type="submit" variant="primary" size="md" className="w-full text-xs py-3">
                      Submit Quote Request
                    </Button>
                  </form>
                ) : (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="p-5 bg-brand-green/10 border border-brand-green/20 rounded-xl text-center space-y-3"
                  >
                    <Check className="w-8 h-8 text-brand-gold mx-auto" />
                    <h5 className="text-sm font-bold text-brand-green dark:text-brand-gold">Request Received</h5>
                    <p className="text-[11px] text-muted-foreground leading-relaxed">
                      Thank you. Your bulk quote request for {selectedProduct.name[language]} has been registered. Our wholesale export team will email you laboratory reports and pricing terms within 24 hours.
                    </p>
                  </motion.div>
                )}
              </div>
            </div>
          )}
        </Dialog>

        {/* Product Comparison Detailed Table Modal */}
        <Dialog
          isOpen={compareOpen}
          onClose={() => setCompareOpen(false)}
          title={dict.products.comparisonTitle}
          size="xl"
        >
          <div className="overflow-x-auto py-2 font-sans">
            <table className="w-full border-collapse border border-brand-green/10 dark:border-brand-gold/15 text-[11px]">
              <thead>
                <tr className="bg-brand-green/5 dark:bg-brand-white/5 border-b border-brand-green/10">
                  <th className="border-r border-brand-green/10 p-3 text-left font-bold text-brand-green dark:text-brand-gold w-1/4">
                    Technical Specifications
                  </th>
                  {compareList.map((prod) => (
                    <th key={prod.id} className="border-r border-brand-green/10 p-3 text-center font-bold text-brand-green dark:text-brand-gold">
                      {prod.name[language]}
                    </th>
                  ))}
                  {/* Fill empty cells if comparing less than 3 */}
                  {[...Array(3 - compareList.length)].map((_, i) => (
                    <th key={i} className="border-r border-brand-green/10 p-3 text-center text-muted-foreground opacity-50">
                      Empty Slot
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-brand-green/5">
                <tr>
                  <td className="border-r border-brand-green/10 p-3 font-bold bg-brand-green/[0.02]">Category</td>
                  {compareList.map((prod) => (
                    <td key={prod.id} className="border-r border-brand-green/10 p-3 text-center capitalize">
                      {prod.category}
                    </td>
                  ))}
                  {[...Array(3 - compareList.length)].map((_, i) => (
                    <td key={i} className="border-r border-brand-green/10 p-3 text-center text-muted-foreground">-</td>
                  ))}
                </tr>
                <tr>
                  <td className="border-r border-brand-green/10 p-3 font-bold bg-brand-green/[0.02]">{dict.products.moisture}</td>
                  {compareList.map((prod) => (
                    <td key={prod.id} className="border-r border-brand-green/10 p-3 text-center">
                      {prod.specs.moisture}
                    </td>
                  ))}
                  {[...Array(3 - compareList.length)].map((_, i) => (
                    <td key={i} className="border-r border-brand-green/10 p-3 text-center text-muted-foreground">-</td>
                  ))}
                </tr>
                <tr>
                  <td className="border-r border-brand-green/10 p-3 font-bold bg-brand-green/[0.02]">{dict.products.color}</td>
                  {compareList.map((prod) => (
                    <td key={prod.id} className="border-r border-brand-green/10 p-3 text-center">
                      {prod.specs.color}
                    </td>
                  ))}
                  {[...Array(3 - compareList.length)].map((_, i) => (
                    <td key={i} className="border-r border-brand-green/10 p-3 text-center text-muted-foreground">-</td>
                  ))}
                </tr>
                <tr>
                  <td className="border-r border-brand-green/10 p-3 font-bold bg-brand-green/[0.02]">{dict.products.shelfLife}</td>
                  {compareList.map((prod) => (
                    <td key={prod.id} className="border-r border-brand-green/10 p-3 text-center">
                      {prod.specs.shelfLife}
                    </td>
                  ))}
                  {[...Array(3 - compareList.length)].map((_, i) => (
                    <td key={i} className="border-r border-brand-green/10 p-3 text-center text-muted-foreground">-</td>
                  ))}
                </tr>
                <tr>
                  <td className="border-r border-brand-green/10 p-3 font-bold bg-brand-green/[0.02]">Purity Certification</td>
                  {compareList.map((prod) => (
                    <td key={prod.id} className="border-r border-brand-green/10 p-3 text-center font-medium text-brand-green dark:text-brand-gold">
                      {prod.specs.purity}
                    </td>
                  ))}
                  {[...Array(3 - compareList.length)].map((_, i) => (
                    <td key={i} className="border-r border-brand-green/10 p-3 text-center text-muted-foreground">-</td>
                  ))}
                </tr>
                <tr>
                  <td className="border-r border-brand-green/10 p-3 font-bold bg-brand-green/[0.02]">{dict.products.packaging}</td>
                  {compareList.map((prod) => (
                    <td key={prod.id} className="border-r border-brand-green/10 p-3 text-center">
                      <div className="flex flex-wrap gap-1 justify-center max-w-[200px] mx-auto">
                        {prod.packaging[language].map((pack, idx) => (
                          <span key={idx} className="text-[7.5px] px-1.5 py-0.5 bg-brand-green/5 rounded">
                            {pack}
                          </span>
                        ))}
                      </div>
                    </td>
                  ))}
                  {[...Array(3 - compareList.length)].map((_, i) => (
                    <td key={i} className="border-r border-brand-green/10 p-3 text-center text-muted-foreground">-</td>
                  ))}
                </tr>
                <tr>
                  <td className="border-r border-brand-green/10 p-3 font-bold bg-brand-green/[0.02]">{dict.products.benefits}</td>
                  {compareList.map((prod) => (
                    <td key={prod.id} className="border-r border-brand-green/10 p-3 text-left">
                      <ul className="list-disc pl-3 space-y-1 text-[9px] text-muted-foreground max-w-[200px]">
                        {prod.benefits[language].map((b, idx) => (
                          <li key={idx}>{b}</li>
                        ))}
                      </ul>
                    </td>
                  ))}
                  {[...Array(3 - compareList.length)].map((_, i) => (
                    <td key={i} className="border-r border-brand-green/10 p-3 text-center text-muted-foreground">-</td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        </Dialog>

      </div>
    </div>
  );
}

export default function ProductsPage() {
  return (
    <Suspense fallback={
      <div className="pt-32 pb-20 text-center text-muted-foreground font-sans">
        Loading product catalogue...
      </div>
    }>
      <ProductsContent />
    </Suspense>
  );
}
