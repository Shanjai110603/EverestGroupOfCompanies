"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { motion, AnimatePresence } from "framer-motion";
import { Package, ShieldCheck, Ship, Award, CheckCircle } from "lucide-react";
import { useLanguage } from "@/components/layout/LanguageProvider";
import Button from "@/components/ui/Button";
import Card, { CardTitle, CardDescription, CardContent } from "@/components/ui/Card";

// Zod Validation Schema
const schema = z.object({
  companyName: z.string().min(2, "Company name must be at least 2 characters"),
  contactName: z.string().min(2, "Contact name must be at least 2 characters"),
  email: z.string().email("Invalid corporate email address"),
  phone: z.string().regex(/^\+?[1-9]\d{1,14}$/, "Please enter a valid phone number with country code"),
  businessType: z.string().min(1, "Please select your business structure"),
  targetVolume: z.number().min(50, "Estimated volume must be at least 50 Kg/month for wholesale pricing"),
  message: z.string().min(10, "Please describe your bulk requirements in detail (min 10 characters)"),
});

type FormData = z.infer<typeof schema>;

export default function Wholesale() {
  const { dict, language } = useLanguage();
  const [success, setSuccess] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: {
      companyName: "",
      contactName: "",
      email: "",
      phone: "",
      businessType: "",
      targetVolume: 50,
      message: "",
    },
  });

  const onSubmit = async (data: FormData) => {
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setSuccess(true);
    reset();
  };

  const capabilities = [
    {
      icon: <Package className="w-6 h-6 text-brand-gold" />,
      title: language === "en" ? "Bulk Supplies" : "மொத்த விநியோகம்",
      desc: language === "en"
        ? "We pack in high-density food-grade HDPE containers, 35kg carboys, or 300kg galvanized steel drums for industrial processors and refiners."
        : "தொழில்துறை சுத்திகரிப்பாளர்களுக்காக 35 கிலோ கேன்கள் அல்லது 300 கிலோ உணவுத் தர பேரல்களில் நாங்கள் மொத்தமாக விநியோகம் செய்கிறோம்.",
    },
    {
      icon: <ShieldCheck className="w-6 h-6 text-brand-gold" />,
      title: language === "en" ? "OEM Private Label" : "பிரைவேட் லேபிள் (OEM)",
      desc: language === "en"
        ? "Complete design and packaging flexibility. We support custom glass bottle fills, honeycomb inclusions, labeling compliance, and custom cartons."
        : "முழுமையான வடிவமைப்பு மற்றும் பேக்கேஜிங் வசதி. வாடிக்கையாளரின் விருப்பத்திற்கேற்ப கண்ணாடி பாட்டில்களில் அடைத்து லேபிளிங் செய்து வழங்குகிறோம்.",
    },
    {
      icon: <Ship className="w-6 h-6 text-brand-gold" />,
      title: language === "en" ? "Export Capability" : "ஏற்றுமதி வசதி",
      desc: language === "en"
        ? "Conveniently close to Tuticorin and Chennai ports. We manage international freight forwarding, customs clearance, and full certificate sets."
        : "தூத்துக்குடி மற்றும் சென்னை துறைமுகங்களுக்கு மிக அருகில் அமைந்துள்ளோம். சர்வதேச கப்பல் சரக்கு, சுங்க அனுமதி போன்றவற்றை எளிதாக நிர்வகிக்கிறோம்.",
    },
  ];

  return (
    <div className="pt-28 pb-20 bg-brand-beige/50 dark:bg-brand-dark/20 min-h-screen font-sans">
      <div className="container mx-auto px-4 md:px-8 max-w-6xl">
        
        {/* Page Header */}
        <section className="mb-16 text-center max-w-3xl mx-auto">
          <span className="text-xs font-bold text-brand-gold uppercase tracking-widest">
            {language === "en" ? "Global B2B Partner" : "உலகளாவிய வணிக கூட்டாண்மை"}
          </span>
          <h1 className="font-heading text-4xl sm:text-5xl font-bold text-brand-green dark:text-brand-gold mt-2 mb-4">
            {dict.wholesale.title}
          </h1>
          <p className="text-sm text-muted-foreground leading-relaxed">
            {dict.wholesale.subtitle}
          </p>
        </section>

        {/* Split Grid: Capabilities & Registration Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Left Column: Info & Certifications */}
          <div className="lg:col-span-5 space-y-8 text-left">
            <div className="space-y-4">
              <h3 className="font-heading text-2xl font-bold text-brand-green dark:text-brand-gold">
                {language === "en" ? "Industrial Supply Standards" : "தொழில்துறை விநியோகத் தரம்"}
              </h3>
              <p className="text-xs leading-relaxed text-muted-foreground">
                {language === "en"
                  ? "At Everest, we are committed to meeting the high-volume procurement demands of pharmacies, food chains, health stores, and global export brokers. Our facility features strict temperature monitoring, batch-wise tracking, and direct certification support."
                  : "எவரெஸ்ட் நிறுவனத்தில், மருந்தகங்கள், உணவு சங்கிலிகள் மற்றும் உலகளாவிய ஏற்றுமதி முகவர்களின் மொத்த கொள்முதல் தேவைகளை பூர்த்தி செய்ய நாங்கள் கடமைப்பட்டுள்ளோம். எங்கள் தொழிற்சாலையில் தொகுதி வாரியான கண்காணிப்பு மற்றும் தர சான்றிதழ்கள் வழங்கப்படுகின்றன."}
              </p>
            </div>

            {/* Capabilities cards */}
            <div className="space-y-4">
              {capabilities.map((cap, i) => (
                <Card key={i} className="p-5 flex items-start space-x-4">
                  <div className="p-2 w-fit bg-brand-green/5 dark:bg-brand-white/5 border border-brand-green/5 rounded-xl shrink-0">
                    {cap.icon}
                  </div>
                  <div className="space-y-1">
                    <CardTitle className="text-sm font-bold">{cap.title}</CardTitle>
                    <CardContent className="text-[11px] leading-relaxed text-muted-foreground p-0">
                      {cap.desc}
                    </CardContent>
                  </div>
                </Card>
              ))}
            </div>

            {/* Certifications Placeholders */}
            <div className="p-5 bg-brand-green/5 dark:bg-brand-white/5 border border-brand-green/10 rounded-2xl">
              <h4 className="text-xs font-bold uppercase text-brand-gold tracking-wider mb-3 flex items-center">
                <Award className="w-4 h-4 mr-1.5" /> Quality Assurance
              </h4>
              <div className="grid grid-cols-3 gap-2 text-center text-[10px] font-sans">
                <div className="p-2 bg-brand-white/60 dark:bg-brand-dark/40 rounded border border-brand-green/10 font-semibold text-brand-green dark:text-brand-gold">FSSAI</div>
                <div className="p-2 bg-brand-white/60 dark:bg-brand-dark/40 rounded border border-brand-green/10 font-semibold text-brand-green dark:text-brand-gold">ISO 9001</div>
                <div className="p-2 bg-brand-white/60 dark:bg-brand-dark/40 rounded border border-brand-green/10 font-semibold text-brand-green dark:text-brand-gold">Lab Certified</div>
              </div>
            </div>
          </div>

          {/* Right Column: Dealer Registration Form */}
          <div className="lg:col-span-7 bg-card-bg border border-card-border p-6 sm:p-8 rounded-2xl shadow-xl">
            <h3 className="font-heading text-2xl font-bold text-brand-green dark:text-brand-gold mb-2 text-left">
              {dict.wholesale.formTitle}
            </h3>
            <p className="text-xs text-muted-foreground mb-6 text-left">
              Submit your corporate registration below. Our commercial department will follow up with sample shipment sheets and catalog pricing models.
            </p>

            <AnimatePresence mode="wait">
              {!success ? (
                <motion.form
                  key="form"
                  onSubmit={handleSubmit(onSubmit)}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="space-y-4 text-left"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-[10px] font-bold text-muted-foreground block mb-1">
                        {dict.wholesale.businessName} *
                      </label>
                      <input
                        type="text"
                        {...register("companyName")}
                        className="w-full px-4 py-2.5 rounded-xl border border-brand-green/20 dark:border-brand-gold/20 bg-brand-white/40 dark:bg-brand-dark/40 focus:outline-none focus:ring-1 focus:ring-brand-gold text-xs"
                        placeholder="e.g. Everest Foods LLC"
                      />
                      {errors.companyName && (
                        <span className="text-[10px] text-red-500 font-semibold mt-1 block">{errors.companyName.message}</span>
                      )}
                    </div>
                    <div>
                      <label className="text-[10px] font-bold text-muted-foreground block mb-1">
                        {dict.wholesale.contactName} *
                      </label>
                      <input
                        type="text"
                        {...register("contactName")}
                        className="w-full px-4 py-2.5 rounded-xl border border-brand-green/20 dark:border-brand-gold/20 bg-brand-white/40 dark:bg-brand-dark/40 focus:outline-none focus:ring-1 focus:ring-brand-gold text-xs"
                        placeholder="e.g. S. Kumar"
                      />
                      {errors.contactName && (
                        <span className="text-[10px] text-red-500 font-semibold mt-1 block">{errors.contactName.message}</span>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-[10px] font-bold text-muted-foreground block mb-1">
                        {dict.wholesale.email} *
                      </label>
                      <input
                        type="email"
                        {...register("email")}
                        className="w-full px-4 py-2.5 rounded-xl border border-brand-green/20 dark:border-brand-gold/20 bg-brand-white/40 dark:bg-brand-dark/40 focus:outline-none focus:ring-1 focus:ring-brand-gold text-xs"
                        placeholder="purchasing@company.com"
                      />
                      {errors.email && (
                        <span className="text-[10px] text-red-500 font-semibold mt-1 block">{errors.email.message}</span>
                      )}
                    </div>
                    <div>
                      <label className="text-[10px] font-bold text-muted-foreground block mb-1">
                        {dict.wholesale.phone} *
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
                        {dict.wholesale.type} *
                      </label>
                      <select
                        {...register("businessType")}
                        className="w-full px-4 py-2.5 rounded-xl border border-brand-green/20 dark:border-brand-gold/20 bg-brand-white/40 dark:bg-brand-dark/40 focus:outline-none focus:ring-1 focus:ring-brand-gold text-xs"
                      >
                        <option value="">{dict.wholesale.typePlaceholder}</option>
                        <option value="Distributor">{dict.wholesale.typeDist}</option>
                        <option value="Wholesale Buyer">{dict.wholesale.typeWholesale}</option>
                        <option value="Retail Store">{dict.wholesale.typeRetail}</option>
                        <option value="Export Partner">{dict.wholesale.typeExport}</option>
                        <option value="OEM Private Label">{dict.wholesale.typeOem}</option>
                      </select>
                      {errors.businessType && (
                        <span className="text-[10px] text-red-500 font-semibold mt-1 block">{errors.businessType.message}</span>
                      )}
                    </div>
                    <div>
                      <label className="text-[10px] font-bold text-muted-foreground block mb-1">
                        {dict.wholesale.volume} *
                      </label>
                      <input
                        type="number"
                        {...register("targetVolume", { valueAsNumber: true })}
                        className="w-full px-4 py-2.5 rounded-xl border border-brand-green/20 dark:border-brand-gold/20 bg-brand-white/40 dark:bg-brand-dark/40 focus:outline-none focus:ring-1 focus:ring-brand-gold text-xs"
                      />
                      {errors.targetVolume && (
                        <span className="text-[10px] text-red-500 font-semibold mt-1 block">{errors.targetVolume.message}</span>
                      )}
                    </div>
                  </div>

                  <div>
                    <label className="text-[10px] font-bold text-muted-foreground block mb-1">
                      {dict.wholesale.message} *
                    </label>
                    <textarea
                      rows={4}
                      {...register("message")}
                      className="w-full px-4 py-2.5 rounded-xl border border-brand-green/20 dark:border-brand-gold/20 bg-brand-white/40 dark:bg-brand-dark/40 focus:outline-none focus:ring-1 focus:ring-brand-gold text-xs resize-none"
                      placeholder="e.g. Seeking Raw forest honey in 300kg steel drums, export certificates, target testing parameters..."
                    />
                    {errors.message && (
                      <span className="text-[10px] text-red-500 font-semibold mt-1 block">{errors.message.message}</span>
                    )}
                  </div>

                  <Button
                    type="submit"
                    variant="primary"
                    size="md"
                    className="w-full text-xs font-semibold py-3.5 mt-2"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? "Submitting Request..." : dict.wholesale.formTitle}
                  </Button>
                </motion.form>
              ) : (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="p-8 text-center bg-brand-green/10 border border-brand-green/20 rounded-2xl space-y-4"
                >
                  <CheckCircle className="w-12 h-12 text-brand-gold mx-auto" />
                  <h4 className="font-heading text-xl font-bold text-brand-green dark:text-brand-gold">
                    {language === "en" ? "Registration Submitted" : "பதிவு சமர்ப்பிக்கப்பட்டது"}
                  </h4>
                  <p className="text-xs text-muted-foreground leading-relaxed max-w-md mx-auto">
                    {dict.wholesale.successMsg}
                  </p>
                  <div className="pt-4">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setSuccess(false)}
                      className="text-xs"
                    >
                      Fill Another Form
                    </Button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>

      </div>
    </div>
  );
}
