"use client";

import React, { useState } from "react";
import Dialog from "../ui/Dialog";
import Button from "../ui/Button";
import { Download, Mail, CheckCircle2, QrCode } from "lucide-react";
import { motion } from "framer-motion";
import { useLanguage } from "./LanguageProvider";

type CatalogDownloadProps = {
  isOpen: boolean;
  onClose: () => void;
};

export default function CatalogDownload({ isOpen, onClose }: CatalogDownloadProps) {
  const { dict, language } = useLanguage();
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [downloading, setDownloading] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSubmitted(true);
  };

  const handleDownload = (fileType: string) => {
    setDownloading(fileType);
    setTimeout(() => {
      setDownloading(null);
      alert(`DEMO: Download of Everest ${fileType === "catalog" ? "Product Catalog" : "Corporate Brochure"} PDF started successfully!`);
    }, 1500);
  };

  return (
    <Dialog
      isOpen={isOpen}
      onClose={() => {
        onClose();
        // Reset state on close
        setTimeout(() => {
          setSubmitted(false);
          setEmail("");
        }, 300);
      }}
      title={language === "en" ? "Technical Catalog Gateway" : "தொழில்நுட்ப ஆவணங்கள்"}
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center py-2">
        {/* Email Subscribe / Form */}
        <div className="flex flex-col space-y-4">
          <h4 className="font-heading text-lg font-semibold text-brand-green dark:text-brand-gold">
            {language === "en" ? "Instant Access" : "உடனடி அணுகல்"}
          </h4>
          <p className="text-sm text-muted-foreground leading-relaxed">
            {language === "en"
              ? "Provide your email address to download our latest product specifications, laboratory test reports, and wholesale pricing catalogues."
              : "எங்கள் சமீபத்திய தயாரிப்பு விவரக்குறிப்புகள், ஆய்வக சோதனை அறிக்கைகள் மற்றும் மொத்த விற்பனை விலை பட்டியல்களைப் பதிவிறக்க உங்கள் மின்னஞ்சல் முகவரியை உள்ளிடவும்."}
          </p>

          {!submitted ? (
            <form onSubmit={handleSubmit} className="flex flex-col space-y-3 pt-2">
              <div className="relative">
                <input
                  type="email"
                  required
                  placeholder="name@company.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-3 rounded-full border border-brand-green/20 dark:border-brand-gold/20 bg-brand-white/40 dark:bg-brand-dark/40 focus:outline-none focus:ring-2 focus:ring-brand-gold text-foreground pl-10 text-sm"
                />
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 text-brand-gold w-4 h-4" />
              </div>
              <Button type="submit" variant="primary" size="md" className="w-full">
                Unlock Downloads
              </Button>
            </form>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="p-4 bg-brand-green/10 border border-brand-green/20 rounded-xl flex flex-col items-center text-center space-y-3"
            >
              <CheckCircle2 className="w-8 h-8 text-brand-gold" />
              <div>
                <h5 className="text-sm font-bold text-brand-green dark:text-brand-gold">Downloads Unlocked</h5>
                <p className="text-xs text-muted-foreground mt-1">Thank you. You can now download the PDFs below.</p>
              </div>

              <div className="flex flex-col w-full space-y-2 pt-2">
                <Button
                  variant="gold"
                  size="sm"
                  onClick={() => handleDownload("catalog")}
                  disabled={downloading !== null}
                  className="w-full text-xs"
                >
                  <Download className="w-3.5 h-3.5 mr-1" />
                  {downloading === "catalog" ? "Preparing..." : "Download Product Catalog (PDF)"}
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleDownload("brochure")}
                  disabled={downloading !== null}
                  className="w-full text-xs"
                >
                  <Download className="w-3.5 h-3.5 mr-1" />
                  {downloading === "brochure" ? "Preparing..." : "Download Corporate Brochure (PDF)"}
                </Button>
              </div>
            </motion.div>
          )}
        </div>

        {/* QR Code Scan / Mobile */}
        <div className="flex flex-col items-center text-center p-6 bg-brand-green/5 dark:bg-brand-white/5 rounded-2xl border border-brand-green/10 dark:border-brand-gold/10">
          <h4 className="font-heading text-base font-semibold text-brand-green dark:text-brand-gold mb-1">
            {language === "en" ? "Scan to Mobile" : "மொபைலில் பெற"}
          </h4>
          <p className="text-xs text-muted-foreground mb-4">
            Scan the QR code to open the catalog directly on your phone or tablet.
          </p>
          
          {/* SVG QR Code Simulation */}
          <div className="bg-brand-white p-4 rounded-xl border border-brand-green/10 dark:border-brand-gold/20 shadow-sm relative group">
            <svg
              className="w-36 h-36 text-brand-green"
              viewBox="0 0 100 100"
              fill="currentColor"
            >
              {/* Dummy QR pattern */}
              <rect x="0" y="0" width="20" height="20" />
              <rect x="5" y="5" width="10" height="10" fill="white" />
              <rect x="80" y="0" width="20" height="20" />
              <rect x="85" y="5" width="10" height="10" fill="white" />
              <rect x="0" y="80" width="20" height="20" />
              <rect x="5" y="85" width="10" height="10" fill="white" />
              
              <rect x="30" y="10" width="10" height="30" />
              <rect x="50" y="0" width="20" height="10" />
              <rect x="40" y="40" width="20" height="20" />
              <rect x="10" y="50" width="15" height="15" />
              <rect x="70" y="30" width="10" height="40" />
              
              <rect x="30" y="70" width="30" height="10" />
              <rect x="80" y="80" width="20" height="20" />
              <rect x="85" y="85" width="10" height="10" fill="white" />
              <rect x="70" y="80" width="10" height="10" />
              
              {/* Logo in center */}
              <circle cx="50" cy="50" r="10" fill="#FFF8EC" />
              <circle cx="50" cy="50" r="8" fill="#F59E0B" />
            </svg>
            <div className="absolute inset-0 bg-brand-dark/5 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center rounded-xl backdrop-blur-[1px]">
              <QrCode className="w-8 h-8 text-brand-green" />
            </div>
          </div>
          <span className="text-[10px] text-muted-foreground mt-3 uppercase tracking-wider font-semibold font-sans">
            Everest PDF Sync
          </span>
        </div>
      </div>
    </Dialog>
  );
}
