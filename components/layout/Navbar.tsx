"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Globe, Moon, Sun, Menu, X, ChevronDown, User, Heart, Sparkles } from "lucide-react";
import { useLanguage } from "./LanguageProvider";
import Button from "../ui/Button";
import Dialog from "../ui/Dialog";

export function Navbar() {
  const { language, setLanguage, dict } = useLanguage();
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [portalMenuOpen, setPortalMenuOpen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    // Dark mode initial sync
    const savedTheme = localStorage.getItem("everest_theme");
    const isDark = savedTheme === "dark" || (!savedTheme && window.matchMedia("(prefers-color-scheme: dark)").matches);
    setIsDarkMode(isDark);
    if (isDark) {
      document.body.classList.add("dark-mode");
    } else {
      document.body.classList.remove("dark-mode");
    }

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleDarkMode = () => {
    const newMode = !isDarkMode;
    setIsDarkMode(newMode);
    if (newMode) {
      document.body.classList.add("dark-mode");
      localStorage.setItem("everest_theme", "dark");
    } else {
      document.body.classList.remove("dark-mode");
      localStorage.setItem("everest_theme", "light");
    }
  };

  const navLinks = [
    { name: dict.nav.home, path: "/" },
    { name: dict.nav.about, path: "/about" },
    { name: dict.nav.products, path: "/products" },
    { name: dict.nav.wholesale, path: "/wholesale" },
    { name: dict.nav.sustainability, path: "/sustainability" },
    { name: dict.nav.gallery, path: "/gallery" },
    { name: dict.nav.contact, path: "/contact" },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          scrolled
            ? "bg-brand-green/95 text-brand-beige py-3 shadow-lg backdrop-blur-md dark:bg-brand-dark/95 border-b border-brand-green/10"
            : "bg-transparent text-brand-green py-5 dark:text-brand-beige"
        }`}
      >
        <div className="container mx-auto px-4 md:px-8 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2 group">
            <span className="font-heading text-xl md:text-2xl font-bold tracking-tight text-brand-green group-hover:text-brand-gold transition-colors dark:text-brand-gold scrolled:text-brand-beige">
              {language === "en" ? (
                <>
                  <span className={`${scrolled ? "text-brand-beige" : "text-brand-green dark:text-brand-beige"}`}>Everest</span>
                  <span className="text-brand-gold ml-1">Group</span>
                </>
              ) : (
                <span className={`${scrolled ? "text-brand-beige" : "text-brand-green dark:text-brand-beige"}`}>எவரெஸ்ட் குழுமம்</span>
              )}
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-6">
            {navLinks.map((link) => {
              const isActive = pathname === link.path;
              return (
                <Link
                  key={link.path}
                  href={link.path}
                  className={`font-sans text-sm font-semibold tracking-wide hover:text-brand-gold transition-colors relative py-1 ${
                    isActive
                      ? scrolled
                        ? "text-brand-gold"
                        : "text-brand-green dark:text-brand-gold"
                      : scrolled
                      ? "text-brand-beige/85"
                      : "text-brand-green/90 dark:text-brand-beige/90"
                  }`}
                >
                  {link.name}
                  {isActive && (
                    <motion.div
                      layoutId="navActiveIndicator"
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-brand-gold"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Action Bar */}
          <div className="hidden lg:flex items-center space-x-4">
            {/* Search Button */}
            <button
              onClick={() => setSearchOpen(true)}
              className="p-2 rounded-full hover:bg-brand-green/5 dark:hover:bg-brand-white/5 transition-colors cursor-pointer text-current"
              aria-label="Search products"
            >
              <Search className="w-5 h-5 text-current hover:text-brand-gold transition-colors" />
            </button>

            {/* Language Selector */}
            <button
              onClick={() => setLanguage(language === "en" ? "ta" : "en")}
              className="flex items-center space-x-1.5 px-3 py-1.5 rounded-full border border-brand-green/20 dark:border-brand-beige/20 hover:border-brand-gold transition-all text-xs font-semibold uppercase cursor-pointer"
            >
              <Globe className="w-4 h-4" />
              <span>{language === "en" ? "TA" : "EN"}</span>
            </button>

            {/* Dark Mode Toggle */}
            <button
              onClick={toggleDarkMode}
              className="p-2 rounded-full hover:bg-brand-green/5 dark:hover:bg-brand-white/5 transition-colors cursor-pointer"
              aria-label="Toggle dark mode"
            >
              {isDarkMode ? <Sun className="w-5 h-5 text-brand-gold" /> : <Moon className="w-5 h-5" />}
            </button>

            {/* Portal Menu Dropdown */}
            <div className="relative">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setPortalMenuOpen(!portalMenuOpen)}
                className={`flex items-center space-x-1 py-1.5 ${
                  scrolled
                    ? "border-brand-beige/30 text-brand-beige hover:bg-brand-beige/10"
                    : "border-brand-green/20 text-brand-green dark:border-brand-beige/25 dark:text-brand-beige"
                }`}
              >
                <User className="w-4 h-4" />
                <span>{dict.nav.portalLogin}</span>
                <ChevronDown className="w-3.5 h-3.5" />
              </Button>

              <AnimatePresence>
                {portalMenuOpen}
                {portalMenuOpen && (
                  <>
                    <div className="fixed inset-0 z-10" onClick={() => setPortalMenuOpen(false)} />
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      className="absolute right-0 mt-2 w-56 rounded-xl glass-effect p-2 shadow-xl z-20 border border-brand-green/10"
                    >
                      <Link
                        href="/contact?tab=dealer"
                        onClick={() => setPortalMenuOpen(false)}
                        className="flex w-full items-center px-4 py-2.5 text-xs text-brand-green dark:text-brand-beige hover:bg-brand-gold/10 rounded-lg transition-colors font-medium"
                      >
                        {dict.nav.dealerPortal}
                      </Link>
                      <Link
                        href="/contact?tab=distributor"
                        onClick={() => setPortalMenuOpen(false)}
                        className="flex w-full items-center px-4 py-2.5 text-xs text-brand-green dark:text-brand-beige hover:bg-brand-gold/10 rounded-lg transition-colors font-medium"
                      >
                        {dict.nav.distributorPortal}
                      </Link>
                      <Link
                        href="/contact?tab=customer"
                        onClick={() => setPortalMenuOpen(false)}
                        className="flex w-full items-center px-4 py-2.5 text-xs text-brand-green dark:text-brand-beige hover:bg-brand-gold/10 rounded-lg transition-colors font-medium"
                      >
                        {dict.nav.customerPortal}
                      </Link>
                    </motion.div>
                  </>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Mobile Actions and Hamburger Toggle */}
          <div className="flex lg:hidden items-center space-x-3">
            <button
              onClick={() => setLanguage(language === "en" ? "ta" : "en")}
              className="p-2 rounded-full border border-brand-green/20 dark:border-brand-beige/20 text-xs font-bold"
            >
              {language === "en" ? "TA" : "EN"}
            </button>
            <button
              onClick={toggleDarkMode}
              className="p-2 rounded-full border border-brand-green/20 dark:border-brand-beige/20"
            >
              {isDarkMode ? <Sun className="w-4 h-4 text-brand-gold" /> : <Moon className="w-4 h-4" />}
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-full hover:bg-brand-green/5 dark:hover:bg-brand-white/5 transition-colors cursor-pointer"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 bg-brand-dark/50 backdrop-blur-sm z-40 lg:hidden"
            />
            {/* Drawer */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="fixed right-0 top-0 bottom-0 w-80 bg-brand-beige dark:bg-brand-dark z-50 p-6 shadow-2xl flex flex-col justify-between lg:hidden overflow-y-auto"
            >
              <div>
                <div className="flex justify-between items-center mb-8 border-b border-brand-green/10 pb-4">
                  <span className="font-heading text-lg font-bold text-brand-green dark:text-brand-gold">
                    {language === "en" ? "Everest Menu" : "எவரெஸ்ட் மெனு"}
                  </span>
                  <button
                    onClick={() => setMobileMenuOpen(false)}
                    className="p-1 rounded-full hover:bg-brand-green/5 text-muted-foreground"
                  >
                    <X className="w-6 h-6" />
                  </button>
                </div>

                {/* Mobile Menu Links */}
                <div className="flex flex-col space-y-4">
                  {navLinks.map((link) => {
                    const isActive = pathname === link.path;
                    return (
                      <Link
                        key={link.path}
                        href={link.path}
                        onClick={() => setMobileMenuOpen(false)}
                        className={`font-sans text-base font-semibold py-2 px-3 rounded-lg hover:bg-brand-gold/10 transition-colors ${
                          isActive
                            ? "bg-brand-gold/15 text-brand-green dark:text-brand-gold"
                            : "text-brand-green/90 dark:text-brand-beige/90"
                        }`}
                      >
                        {link.name}
                      </Link>
                    );
                  })}
                  
                  {/* Search Link in Mobile */}
                  <button
                    onClick={() => {
                      setMobileMenuOpen(false);
                      setSearchOpen(true);
                    }}
                    className="flex items-center space-x-2 font-sans text-base font-semibold py-2 px-3 rounded-lg hover:bg-brand-gold/10 text-brand-green/90 dark:text-brand-beige/90 text-left w-full cursor-pointer"
                  >
                    <Search className="w-5 h-5 text-brand-gold" />
                    <span>Search Products</span>
                  </button>
                </div>
              </div>

              {/* Drawer Footer Portals */}
              <div className="mt-8 pt-6 border-t border-brand-green/10 flex flex-col space-y-3">
                <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider pl-3">
                  Partner Portals (UI Only)
                </span>
                <Link
                  href="/contact?tab=dealer"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center space-x-2 py-2 px-3 rounded-lg hover:bg-brand-gold/10 text-brand-green/80 dark:text-brand-beige/80 text-sm font-medium"
                >
                  <Sparkles className="w-4 h-4 text-brand-gold" />
                  <span>{dict.nav.dealerPortal}</span>
                </Link>
                <Link
                  href="/contact?tab=distributor"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center space-x-2 py-2 px-3 rounded-lg hover:bg-brand-gold/10 text-brand-green/80 dark:text-brand-beige/80 text-sm font-medium"
                >
                  <Sparkles className="w-4 h-4 text-brand-gold" />
                  <span>{dict.nav.distributorPortal}</span>
                </Link>
                <Link
                  href="/contact?tab=customer"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center space-x-2 py-2 px-3 rounded-lg hover:bg-brand-gold/10 text-brand-green/80 dark:text-brand-beige/80 text-sm font-medium"
                >
                  <Sparkles className="w-4 h-4 text-brand-gold" />
                  <span>{dict.nav.customerPortal}</span>
                </Link>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Global Search Overlay Modal */}
      <Dialog
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
        title={language === "en" ? "Live Product Search" : "தயாரிப்பு நேரடித் தேடல்"}
      >
        <div className="flex flex-col space-y-4">
          <div className="relative">
            <input
              type="text"
              placeholder={dict.nav.searchPlaceholder}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full px-5 py-3 rounded-full border border-brand-green/20 dark:border-brand-gold/20 bg-brand-white/40 dark:bg-brand-dark/40 focus:outline-none focus:ring-2 focus:ring-brand-gold text-foreground pl-12 shadow-sm"
              autoFocus
            />
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-gold w-5 h-5" />
          </div>

          <div className="mt-4">
            <p className="text-xs text-muted-foreground italic mb-2">
              Try searching: &quot;Raw Honey&quot;, &quot;Kurinji&quot;, &quot;Ghee&quot;, &quot;Soaps&quot;, &quot;Garlic&quot;
            </p>
            {searchQuery ? (
              <div className="flex flex-col space-y-2 max-h-60 overflow-y-auto">
                {/* Search suggestion link (dynamic navigation to /products) */}
                <Link
                  href={`/products?q=${encodeURIComponent(searchQuery)}`}
                  onClick={() => setSearchOpen(false)}
                  className="flex items-center justify-between p-3 bg-brand-gold/10 hover:bg-brand-gold/20 rounded-xl transition-all border border-brand-gold/25"
                >
                  <div className="flex flex-col">
                    <span className="text-sm font-semibold text-brand-green dark:text-brand-gold">
                      View all matching results for &quot;{searchQuery}&quot;
                    </span>
                    <span className="text-xs text-muted-foreground">Go to full search results page</span>
                  </div>
                  <ChevronDown className="-rotate-90 w-4 h-4 text-brand-gold" />
                </Link>
              </div>
            ) : (
              <div className="p-8 text-center text-muted-foreground opacity-80">
                Type above to begin live filtering our catalogue...
              </div>
            )}
          </div>
        </div>
      </Dialog>
    </>
  );
}
export default Navbar;
