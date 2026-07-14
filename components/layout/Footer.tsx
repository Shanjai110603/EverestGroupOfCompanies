"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Mail, Phone, MapPin, Instagram, Facebook, Award, ArrowUp, FileText } from "lucide-react";
import { useLanguage } from "./LanguageProvider";
import CatalogDownload from "./CatalogDownload";

export function Footer() {
  const { dict, language } = useLanguage();
  const [catalogOpen, setCatalogOpen] = useState(false);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-brand-green text-brand-beige pt-16 pb-8 dark:bg-brand-dark/95 border-t border-brand-green/20">
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Company Brief */}
          <div className="flex flex-col space-y-4">
            <span className="font-heading text-2xl font-bold tracking-tight text-brand-gold">
              {language === "en" ? "Everest Group" : "எவரெஸ்ட் குழுமம்"}
            </span>
            <p className="text-sm opacity-80 leading-relaxed font-sans">
              {language === "en"
                ? "Premium manufacturer and supplier of 100% natural, raw forest honey and organic wellness products. Crafted with pure heritage since 2007 in Pollachi, Tamil Nadu."
                : "100% இயற்கை தேன் மற்றும் கரிம நல்வாழ்வு தயாரிப்புகளின் உற்பத்தியாளர் மற்றும் மொத்த விநியோகஸ்தர். 2007 முதல் பொள்ளாச்சியில் இருந்து தூய்மையுடன் வழங்கப்படுகிறது."}
            </p>
            {/* Social Icons */}
            <div className="flex space-x-3 pt-2">
              <a href="#" className="p-2 rounded-full bg-brand-beige/10 hover:bg-brand-gold hover:text-brand-dark transition-all" aria-label="Instagram">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" className="p-2 rounded-full bg-brand-beige/10 hover:bg-brand-gold hover:text-brand-dark transition-all" aria-label="Facebook">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="https://www.tradeindia.com/everest-group-of-companies-61496836/" target="_blank" rel="noopener noreferrer" className="p-2 rounded-full bg-brand-beige/10 hover:bg-brand-gold hover:text-brand-dark transition-all text-xs font-bold leading-none flex items-center justify-center font-sans" title="TradeIndia Listing">
                TI
              </a>
              <a href="https://www.exportersindia.com/everest-group-companies/" target="_blank" rel="noopener noreferrer" className="p-2 rounded-full bg-brand-beige/10 hover:bg-brand-gold hover:text-brand-dark transition-all text-xs font-bold leading-none flex items-center justify-center font-sans" title="ExportersIndia Listing">
                EI
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="flex flex-col space-y-4">
            <h4 className="font-heading text-lg font-bold text-brand-gold">
              {language === "en" ? "Sitemap" : "இணையதள வரைபடம்"}
            </h4>
            <ul className="flex flex-col space-y-2.5 text-sm font-sans">
              <li>
                <Link href="/" className="opacity-85 hover:opacity-100 hover:text-brand-gold transition-colors">
                  {dict.nav.home}
                </Link>
              </li>
              <li>
                <Link href="/about" className="opacity-85 hover:opacity-100 hover:text-brand-gold transition-colors">
                  {dict.nav.about}
                </Link>
              </li>
              <li>
                <Link href="/products" className="opacity-85 hover:opacity-100 hover:text-brand-gold transition-colors">
                  {dict.nav.products}
                </Link>
              </li>
              <li>
                <Link href="/wholesale" className="opacity-85 hover:opacity-100 hover:text-brand-gold transition-colors">
                  {dict.nav.wholesale}
                </Link>
              </li>
              <li>
                <Link href="/sustainability" className="opacity-85 hover:opacity-100 hover:text-brand-gold transition-colors">
                  {dict.nav.sustainability}
                </Link>
              </li>
              <li>
                <Link href="/gallery" className="opacity-85 hover:opacity-100 hover:text-brand-gold transition-colors">
                  {dict.nav.gallery}
                </Link>
              </li>
              <li>
                <Link href="/contact" className="opacity-85 hover:opacity-100 hover:text-brand-gold transition-colors">
                  {dict.nav.contact}
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="flex flex-col space-y-4">
            <h4 className="font-heading text-lg font-bold text-brand-gold">
              {language === "en" ? "Head Office" : "தலைமை அலுவலகம்"}
            </h4>
            <ul className="flex flex-col space-y-3 text-sm font-sans opacity-90">
              <li className="flex items-start space-x-2">
                <MapPin className="w-5 h-5 text-brand-gold shrink-0 mt-0.5" />
                <span>
                  SH-21, Unjavelampatti,<br />
                  Pollachi, Tamil Nadu 642003, India
                </span>
              </li>
              <li className="flex items-center space-x-2">
                <Phone className="w-4 h-4 text-brand-gold shrink-0" />
                <a href="tel:+919876543210" className="hover:text-brand-gold transition-colors">
                  +91 98765 43210 (Demo)
                </a>
              </li>
              <li className="flex items-center space-x-2">
                <Mail className="w-4 h-4 text-brand-gold shrink-0" />
                <a href="mailto:info@everestcompanies.com" className="hover:text-brand-gold transition-colors">
                  info@everestcompanies.com
                </a>
              </li>
              <li className="flex items-center space-x-2 text-xs opacity-75">
                <span className="font-semibold text-brand-gold">{dict.common.workingHours}:</span>
                <span>{dict.common.workingHoursVal}</span>
              </li>
            </ul>
          </div>

          {/* Downloads & Quality */}
          <div className="flex flex-col space-y-4">
            <h4 className="font-heading text-lg font-bold text-brand-gold">
              {language === "en" ? "Downloads & Quality" : "பதிவிறக்கங்கள் & சான்றிதழ்கள்"}
            </h4>
            <p className="text-sm opacity-85 leading-relaxed font-sans">
              Access technical catalogs, export sheets, and brochures for bulk ordering.
            </p>
            <button
              onClick={() => setCatalogOpen(true)}
              className="flex items-center justify-center space-x-2 w-full px-5 py-2.5 rounded-full bg-brand-gold text-brand-dark hover:bg-amber-600 transition-colors font-semibold font-sans text-xs cursor-pointer shadow-md"
            >
              <FileText className="w-4 h-4" />
              <span>{dict.common.downloadCatalogue}</span>
            </button>
            <div className="flex items-center space-x-2 text-xs opacity-80 pt-1 font-sans">
              <Award className="w-4 h-4 text-brand-gold" />
              <span>FSSAI / ISO 9001 Approved Facility</span>
            </div>
          </div>
        </div>

        {/* Concept Disclaimer Note */}
        <div className="border-t border-brand-beige/10 pt-6 mt-6">
          <p className="text-xs text-brand-beige/70 leading-relaxed font-sans italic text-center max-w-4xl mx-auto">
            &quot;Concept website created for demonstration purposes. Business information is based on publicly available sources. Placeholder content may be present and should be verified with the business owner before publication.&quot;
          </p>
        </div>

        {/* Footer Bottom */}
        <div className="border-t border-brand-beige/10 pt-6 mt-4 flex flex-col md:flex-row justify-between items-center text-xs opacity-80 font-sans">
          <span>
            &copy; {new Date().getFullYear()} Everest Group of Companies. All Rights Reserved (Demo Concept).
          </span>
          <div className="flex space-x-4 mt-3 md:mt-0">
            <a href="#" className="hover:text-brand-gold transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-brand-gold transition-colors">Terms of Service</a>
            <button
              onClick={scrollToTop}
              className="flex items-center space-x-1 hover:text-brand-gold transition-colors focus:outline-none cursor-pointer"
            >
              <span>{dict.common.backToTop}</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Catalog Download dialog Modal */}
      <CatalogDownload isOpen={catalogOpen} onClose={() => setCatalogOpen(false)} />
    </footer>
  );
}
export default Footer;
