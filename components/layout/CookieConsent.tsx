"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Info, X } from "lucide-react";
import Button from "../ui/Button";
import { useLanguage } from "./LanguageProvider";

export default function CookieConsent() {
  const { language } = useLanguage();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Check if consent has already been given
    const consent = localStorage.getItem("everest_cookie_consent");
    if (!consent) {
      const timer = setTimeout(() => {
        setIsVisible(true);
      }, 2500); // Wait 2.5s to show it gracefully
      return () => clearTimeout(timer);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem("everest_cookie_consent", "accepted");
    setIsVisible(false);
  };

  const handleDecline = () => {
    localStorage.setItem("everest_cookie_consent", "declined");
    setIsVisible(false);
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ type: "spring", stiffness: 260, damping: 20 }}
          className="fixed bottom-6 left-6 right-6 md:left-8 md:right-auto md:max-w-md z-40"
        >
          <div className="glass-effect rounded-2xl p-5 shadow-2xl border border-brand-green/10 dark:border-brand-gold/15 flex flex-col space-y-4">
            <div className="flex items-start space-x-3">
              <Info className="w-5 h-5 text-brand-gold shrink-0 mt-0.5" />
              <div className="space-y-1">
                <h5 className="font-heading text-sm font-bold text-brand-green dark:text-brand-gold">
                  {language === "en" ? "Cookie Policy (Demo)" : "குக்கீ கொள்கை (மாதிரி)"}
                </h5>
                <p className="text-[11px] leading-relaxed text-muted-foreground opacity-90">
                  {language === "en"
                    ? "This demonstration website uses local storage to maintain your language choice and preferences. No personal tracking data is shared."
                    : "இந்த மாதிரி இணையதளம் உங்கள் மொழி தேர்வு மற்றும் விருப்பங்களை சேமிக்க உள்ளூர் நினைவகத்தை பயன்படுத்துகிறது. எந்தவொரு தனிப்பட்ட தரவும் பகிரப்படாது."}
                </p>
              </div>
            </div>
            <div className="flex items-center justify-end space-x-2 pt-1">
              <button
                onClick={handleDecline}
                className="px-3.5 py-1.5 rounded-full hover:bg-brand-green/5 dark:hover:bg-brand-white/5 text-[10px] font-bold text-muted-foreground transition-all cursor-pointer"
              >
                {language === "en" ? "Decline" : "நிராகரி"}
              </button>
              <Button
                variant="gold"
                size="sm"
                onClick={handleAccept}
                className="text-[10px] px-4 py-2"
              >
                {language === "en" ? "Accept All" : "அனைத்தையும் அனுமதி"}
              </Button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
