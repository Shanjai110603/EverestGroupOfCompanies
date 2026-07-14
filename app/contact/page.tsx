"use client";

import React, { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, Phone, MapPin, CheckCircle, ArrowRight, UserCheck, KeyRound, Sparkles, Send } from "lucide-react";
import { useLanguage } from "@/components/layout/LanguageProvider";
import Button from "@/components/ui/Button";
import Card, { CardTitle, CardDescription, CardContent } from "@/components/ui/Card";

// Zod Validation for Enquiry Form
const contactSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  phone: z.string().regex(/^\+?[1-9]\d{1,14}$/, "Please enter a valid phone number"),
  subject: z.string().min(3, "Subject must be at least 3 characters"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

type ContactFormData = z.infer<typeof contactSchema>;

function ContactContent() {
  const { dict, language } = useLanguage();
  const searchParams = useSearchParams();
  
  // Tab control: "enquiry" | "portal"
  const [activeFormTab, setActiveFormTab] = useState<"enquiry" | "portal">("enquiry");
  
  // Portal subtype: "dealer" | "distributor" | "customer"
  const [portalType, setPortalType] = useState<"dealer" | "distributor" | "customer">("dealer");
  
  const [success, setSuccess] = useState(false);
  const [loginSuccess, setLoginSuccess] = useState(false);

  // Sync tab from URL ?tab=dealer or similar
  useEffect(() => {
    const tab = searchParams.get("tab");
    if (tab === "dealer") {
      setActiveFormTab("portal");
      setPortalType("dealer");
    } else if (tab === "distributor") {
      setActiveFormTab("portal");
      setPortalType("distributor");
    } else if (tab === "customer") {
      setActiveFormTab("portal");
      setPortalType("customer");
    }
  }, [searchParams]);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      subject: "",
      message: "",
    },
  });

  const onSubmit = async (data: ContactFormData) => {
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setSuccess(true);
    reset();
  };

  const handlePortalLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoginSuccess(true);
    setTimeout(() => {
      setLoginSuccess(false);
      alert(`DEMO: Login successful for ${portalType.toUpperCase()} portal! Since this is a concept/UI demo, access to database panels is restricted.`);
    }, 1500);
  };

  return (
    <div className="pt-28 pb-20 bg-brand-beige/50 dark:bg-brand-dark/20 min-h-screen font-sans">
      <div className="container mx-auto px-4 md:px-8 max-w-6xl">
        
        {/* Page Header */}
        <section className="mb-16 text-center max-w-3xl mx-auto">
          <span className="text-xs font-bold text-brand-gold uppercase tracking-widest">
            {language === "en" ? "Connect With Us" : "தொடர்பு கொள்ள"}
          </span>
          <h1 className="font-heading text-4xl sm:text-5xl font-bold text-brand-green dark:text-brand-gold mt-2 mb-4">
            {dict.contact.title}
          </h1>
          <p className="text-sm text-muted-foreground leading-relaxed">
            {dict.contact.subtitle}
          </p>
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Left Column: Contact details & Vector Map */}
          <div className="lg:col-span-5 space-y-8 text-left">
            
            {/* Address cards */}
            <div className="space-y-4">
              <h3 className="font-heading text-2xl font-bold text-brand-green dark:text-brand-gold">
                {language === "en" ? "Headquarters & Plant" : "தலைமை அலுவலகம்"}
              </h3>
              
              <ul className="space-y-5 text-sm">
                <li className="flex items-start space-x-3.5">
                  <div className="p-2 bg-brand-green/5 dark:bg-brand-white/5 border border-brand-green/10 rounded-xl shrink-0 mt-0.5">
                    <MapPin className="w-5 h-5 text-brand-gold" />
                  </div>
                  <div>
                    <span className="font-bold block text-xs uppercase tracking-wider text-brand-green dark:text-brand-gold mb-1">
                      {dict.common.addressLabel}
                    </span>
                    <span className="text-muted-foreground leading-relaxed">
                      SH-21, Unjavelampatti,<br />
                      Pollachi, Tamil Nadu 642003, India
                    </span>
                  </div>
                </li>

                <li className="flex items-start space-x-3.5">
                  <div className="p-2 bg-brand-green/5 dark:bg-brand-white/5 border border-brand-green/10 rounded-xl shrink-0 mt-0.5">
                    <Phone className="w-5 h-5 text-brand-gold" />
                  </div>
                  <div>
                    <span className="font-bold block text-xs uppercase tracking-wider text-brand-green dark:text-brand-gold mb-1">
                      {dict.common.phoneLabel}
                    </span>
                    <a href="tel:+919876543210" className="text-muted-foreground hover:text-brand-gold transition-colors">
                      +91 98765 43210 (Demo)
                    </a>
                  </div>
                </li>

                <li className="flex items-start space-x-3.5">
                  <div className="p-2 bg-brand-green/5 dark:bg-brand-white/5 border border-brand-green/10 rounded-xl shrink-0 mt-0.5">
                    <Mail className="w-5 h-5 text-brand-gold" />
                  </div>
                  <div>
                    <span className="font-bold block text-xs uppercase tracking-wider text-brand-green dark:text-brand-gold mb-1">
                      {dict.common.emailLabel}
                    </span>
                    <a href="mailto:info@everestcompanies.com" className="text-muted-foreground hover:text-brand-gold transition-colors">
                      info@everestcompanies.com
                    </a>
                  </div>
                </li>
              </ul>
            </div>

            {/* Custom Styled Map Placeholder (SVG vector map with brand assets) */}
            <div className="p-4 bg-brand-green/5 dark:bg-brand-white/5 border border-brand-green/10 rounded-2xl overflow-hidden relative group">
              <span className="text-[10px] font-sans font-bold text-brand-gold uppercase tracking-wider block mb-2">
                {dict.contact.location}
              </span>
              
              {/* Simulated Map Graphic */}
              <div className="w-full h-44 rounded-xl bg-brand-beige dark:bg-brand-dark/50 flex flex-col items-center justify-center border border-brand-green/5 relative shadow-inner">
                {/* Simulated Roads/Grid SVGs */}
                <svg className="absolute inset-0 w-full h-full opacity-20 text-brand-green dark:text-brand-gold" xmlns="http://www.w3.org/2000/svg" stroke="currentColor" strokeWidth="1.5">
                  <line x1="0" y1="50" x2="300" y2="50" />
                  <line x1="100" y1="0" x2="100" y2="200" />
                  <line x1="0" y1="120" x2="300" y2="120" />
                  <line x1="220" y1="0" x2="220" y2="200" />
                  <circle cx="100" cy="120" r="40" fill="none" strokeWidth="1" strokeDasharray="3" />
                </svg>
                
                {/* Pin element */}
                <div className="z-10 flex flex-col items-center relative">
                  <motion.div
                    animate={{ y: [0, -6, 0] }}
                    transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
                    className="p-2 rounded-full bg-brand-green text-brand-gold border-2 border-brand-gold shadow-lg"
                  >
                    <MapPin className="w-5 h-5 fill-brand-gold text-brand-green" />
                  </motion.div>
                  <span className="bg-brand-green text-brand-beige dark:bg-brand-gold dark:text-brand-dark px-2.5 py-0.5 rounded text-[8px] font-bold uppercase tracking-widest mt-2 border border-brand-gold/25 shadow-md">
                    Everest HQ
                  </span>
                </div>

                <span className="absolute bottom-2 right-3 text-[8px] text-muted-foreground tracking-wider font-semibold font-sans italic">
                  Unjavelampatti, Pollachi, TN
                </span>
              </div>
            </div>

          </div>

          {/* Right Column: Tabbed Inquiry Form vs login portals */}
          <div className="lg:col-span-7 bg-card-bg border border-card-border p-6 sm:p-8 rounded-2xl shadow-xl flex flex-col">
            {/* Tab Toggles */}
            <div className="flex border-b border-brand-green/10 dark:border-brand-gold/10 pb-4 mb-6">
              <button
                onClick={() => setActiveFormTab("enquiry")}
                className={`flex-1 pb-2 text-center text-xs font-bold uppercase tracking-wider border-b-2 transition-all cursor-pointer ${
                  activeFormTab === "enquiry"
                    ? "border-brand-gold text-brand-green dark:text-brand-gold"
                    : "border-transparent text-muted-foreground hover:text-brand-green"
                }`}
              >
                Inquiry Form
              </button>
              <button
                onClick={() => setActiveFormTab("portal")}
                className={`flex-1 pb-2 text-center text-xs font-bold uppercase tracking-wider border-b-2 transition-all cursor-pointer ${
                  activeFormTab === "portal"
                    ? "border-brand-gold text-brand-green dark:text-brand-gold"
                    : "border-transparent text-muted-foreground hover:text-brand-green"
                }`}
              >
                Partner Portals
              </button>
            </div>

            {/* Render Active Tab */}
            <AnimatePresence mode="wait">
              {activeFormTab === "enquiry" ? (
                <motion.div
                  key="enquiry"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  className="space-y-4"
                >
                  <h3 className="font-heading text-2xl font-bold text-brand-green dark:text-brand-gold text-left">
                    General Enquiry
                  </h3>
                  <p className="text-xs text-muted-foreground text-left mb-4">
                    Send us your feedback, questions, or catalog requests. Our customer support will respond as soon as possible.
                  </p>

                  {!success ? (
                    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 text-left">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="text-[10px] font-bold text-muted-foreground block mb-1">
                            {dict.contact.formName} *
                          </label>
                          <input
                            type="text"
                            {...register("name")}
                            className="w-full px-4 py-2.5 rounded-xl border border-brand-green/20 dark:border-brand-gold/20 bg-brand-white/40 dark:bg-brand-dark/40 focus:outline-none focus:ring-1 focus:ring-brand-gold text-xs"
                            placeholder="e.g. Shanmugam"
                          />
                          {errors.name && (
                            <span className="text-[10px] text-red-500 font-semibold mt-1 block">{errors.name.message}</span>
                          )}
                        </div>
                        <div>
                          <label className="text-[10px] font-bold text-muted-foreground block mb-1">
                            {dict.contact.formPhone} *
                          </label>
                          <input
                            type="text"
                            {...register("phone")}
                            className="w-full px-4 py-2.5 rounded-xl border border-brand-green/20 dark:border-brand-gold/20 bg-brand-white/40 dark:bg-brand-dark/40 focus:outline-none focus:ring-1 focus:ring-brand-gold text-xs"
                            placeholder="e.g. +919876543210"
                          />
                          {errors.phone && (
                            <span className="text-[10px] text-red-500 font-semibold mt-1 block">{errors.phone.message}</span>
                          )}
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="text-[10px] font-bold text-muted-foreground block mb-1">
                            {dict.contact.formEmail} *
                          </label>
                          <input
                            type="email"
                            {...register("email")}
                            className="w-full px-4 py-2.5 rounded-xl border border-brand-green/20 dark:border-brand-gold/20 bg-brand-white/40 dark:bg-brand-dark/40 focus:outline-none focus:ring-1 focus:ring-brand-gold text-xs"
                            placeholder="name@mail.com"
                          />
                          {errors.email && (
                            <span className="text-[10px] text-red-500 font-semibold mt-1 block">{errors.email.message}</span>
                          )}
                        </div>
                        <div>
                          <label className="text-[10px] font-bold text-muted-foreground block mb-1">
                            {dict.contact.formSubject} *
                          </label>
                          <input
                            type="text"
                            {...register("subject")}
                            className="w-full px-4 py-2.5 rounded-xl border border-brand-green/20 dark:border-brand-gold/20 bg-brand-white/40 dark:bg-brand-dark/40 focus:outline-none focus:ring-1 focus:ring-brand-gold text-xs"
                            placeholder="e.g. Honey Purity Inquiry"
                          />
                          {errors.subject && (
                            <span className="text-[10px] text-red-500 font-semibold mt-1 block">{errors.subject.message}</span>
                          )}
                        </div>
                      </div>

                      <div>
                        <label className="text-[10px] font-bold text-muted-foreground block mb-1">
                          {dict.contact.formMessage} *
                        </label>
                        <textarea
                          rows={4}
                          {...register("message")}
                          className="w-full px-4 py-2.5 rounded-xl border border-brand-green/20 dark:border-brand-gold/20 bg-brand-white/40 dark:bg-brand-dark/40 focus:outline-none focus:ring-1 focus:ring-brand-gold text-xs resize-none"
                          placeholder="Type your query here..."
                        />
                        {errors.message && (
                          <span className="text-[10px] text-red-500 font-semibold mt-1 block">{errors.message.message}</span>
                        )}
                      </div>

                      <Button
                        type="submit"
                        variant="primary"
                        size="md"
                        className="w-full text-xs font-semibold py-3.5 mt-2 flex items-center justify-center space-x-1.5"
                        disabled={isSubmitting}
                      >
                        <Send className="w-3.5 h-3.5" />
                        <span>{dict.common.submit}</span>
                      </Button>
                    </form>
                  ) : (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="p-8 text-center bg-brand-green/10 border border-brand-green/20 rounded-2xl space-y-4"
                    >
                      <CheckCircle className="w-12 h-12 text-brand-gold mx-auto" />
                      <h4 className="font-heading text-xl font-bold text-brand-green dark:text-brand-gold">
                        Enquiry Submitted
                      </h4>
                      <p className="text-xs text-muted-foreground leading-relaxed max-w-md mx-auto">
                        {dict.contact.success}
                      </p>
                      <div className="pt-4">
                        <Button variant="outline" size="sm" onClick={() => setSuccess(false)} className="text-xs">
                          Send Another Message
                        </Button>
                      </div>
                    </motion.div>
                  )}
                </motion.div>
              ) : (
                <motion.div
                  key="portal"
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 10 }}
                  className="space-y-4"
                >
                  <h3 className="font-heading text-2xl font-bold text-brand-green dark:text-brand-gold text-left flex items-center">
                    Portal Login Mock <Sparkles className="w-4 h-4 text-brand-gold ml-1.5" />
                  </h3>
                  <p className="text-xs text-muted-foreground text-left mb-6">
                    Select your portal role below to access invoice details, tracking information, and wholesale bulk catalogs (UI Sandbox).
                  </p>

                  {/* Portal Role Selector pills */}
                  <div className="flex bg-brand-green/5 dark:bg-brand-white/5 p-1 rounded-xl border border-brand-green/10 mb-6">
                    {(["dealer", "distributor", "customer"] as const).map((role) => (
                      <button
                        key={role}
                        onClick={() => setPortalType(role)}
                        className={`flex-1 py-2 text-center rounded-lg text-[10px] font-bold uppercase tracking-wider transition-colors cursor-pointer ${
                          portalType === role
                            ? "bg-brand-green text-brand-beige dark:bg-brand-gold dark:text-brand-dark shadow-sm"
                            : "text-muted-foreground hover:text-brand-green"
                        }`}
                      >
                        {role === "dealer" ? "Dealer" : role === "distributor" ? "Distributor" : "Customer"}
                      </button>
                    ))}
                  </div>

                  {/* Login Form */}
                  <form onSubmit={handlePortalLogin} className="space-y-4 text-left">
                    <div>
                      <label className="text-[10px] font-bold text-muted-foreground block mb-1">
                        Corporate ID / Email Address
                      </label>
                      <div className="relative">
                        <input
                          type="text"
                          required
                          placeholder={`${portalType}@everestcompanies.com`}
                          className="w-full px-4 py-3 rounded-xl border border-brand-green/20 dark:border-brand-gold/20 bg-brand-white/40 dark:bg-brand-dark/40 focus:outline-none focus:ring-1 focus:ring-brand-gold text-xs pl-10"
                        />
                        <UserCheck className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-gold w-4 h-4" />
                      </div>
                    </div>

                    <div>
                      <label className="text-[10px] font-bold text-muted-foreground block mb-1">
                        Security Password
                      </label>
                      <div className="relative">
                        <input
                          type="password"
                          required
                          placeholder="••••••••"
                          className="w-full px-4 py-3 rounded-xl border border-brand-green/20 dark:border-brand-gold/20 bg-brand-white/40 dark:bg-brand-dark/40 focus:outline-none focus:ring-1 focus:ring-brand-gold text-xs pl-10"
                        />
                        <KeyRound className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-gold w-4 h-4" />
                      </div>
                    </div>

                    <div className="flex items-center justify-between text-[10px] font-sans">
                      <label className="flex items-center space-x-1.5 text-muted-foreground select-none cursor-pointer">
                        <input type="checkbox" className="w-3.5 h-3.5 rounded accent-brand-gold border-brand-green/10" />
                        <span>Remember Login</span>
                      </label>
                      <a href="#" className="text-brand-gold hover:underline font-semibold">Forgot credentials?</a>
                    </div>

                    <Button
                      type="submit"
                      variant="gold"
                      size="md"
                      className="w-full text-xs font-semibold py-3.5 mt-4"
                    >
                      Authenticate {portalType.toUpperCase()} Portal
                    </Button>
                  </form>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>

      </div>
    </div>
  );
}

export default function Contact() {
  return (
    <Suspense fallback={
      <div className="pt-32 pb-20 text-center text-muted-foreground font-sans">
        Loading contact portals...
      </div>
    }>
      <ContactContent />
    </Suspense>
  );
}
