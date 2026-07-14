"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageSquare, X, Send, Sparkles, Check } from "lucide-react";
import { useLanguage } from "./LanguageProvider";

type Message = {
  id: string;
  sender: "user" | "bot";
  text: string;
  timestamp: Date;
};

export default function AIChatbot() {
  const { language } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  // Initialize with greeting
  useEffect(() => {
    if (messages.length === 0) {
      setMessages([
        {
          id: "welcome",
          sender: "bot",
          text:
            language === "en"
              ? "Hello! I am the Everest Assistant. How can I help you today? I can share information about our organic honey, export options, Pollachi facilities, or certificate standards."
              : "வணக்கம்! நான் எவரெஸ்ட் நல்வாழ்வு உதவியாளர். எங்கள் இயற்கை தேன், ஏற்றுமதி வழிகள் அல்லது பொள்ளாச்சி தயாரிப்புகள் பற்றி உங்களிடம் உள்ள சந்தேகங்களைக் கேளுங்கள்.",
          timestamp: new Date(),
        },
      ]);
    }
  }, [language, messages.length]);

  // Scroll to bottom on message
  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isTyping]);

  const quickReplies = [
    {
      label: language === "en" ? "Is your honey pure?" : "தேன் தூய்மையானதா?",
      reply:
        language === "en"
          ? "All Everest honey is 100% natural, raw, and unpasteurized. We perform state-of-the-art laboratory testing on every batch. We do not feed bees sugar syrup nor do we use chemical filtering."
          : "எவரெஸ்ட் தேன் 100% இயற்கையானது, கச்சா மற்றும் பதப்படுத்தப்படாதது. ஒவ்வொரு தொகுதியும் அதிநவீன ஆய்வக பரிசோதனைக்கு உட்படுத்தப்படுகிறது. நாங்கள் செயற்கை சர்க்கரை அல்லது இரசாயனங்களை சேர்ப்பதில்லை.",
    },
    {
      label: language === "en" ? "Tell me about Kurinji Honey" : "குறிஞ்சி தேன் பற்றி கூறுங்கள்",
      reply:
        language === "en"
          ? "Kurinji Honey is one of our rarest specialties, harvested from the Strobilanthes kunthiana (Kurinji) flower which blooms only once in 12 years in the Western Ghats mountain range near Pollachi. It has unique medicinal and herbal properties."
          : "குறிஞ்சி தேன் என்பது பொள்ளாச்சிக்கு அருகிலுள்ள மேற்கு தொடர்ச்சி மலைகளில் 12 ஆண்டுகளுக்கு ஒருமுறை மட்டுமே மலரும் குறிஞ்சிப் பூக்களிலிருந்து அறுவடை செய்யப்படும் அரிய வகை தேன் ஆகும். இது சிறந்த மருத்துவ குணங்கள் கொண்டது.",
    },
    {
      label: language === "en" ? "Do you export?" : "ஏற்றுமதி செய்கிறீர்களா?",
      reply:
        language === "en"
          ? "Yes! We export globally from Pollachi, Tamil Nadu. We are well-connected to Chennai and Tuticorin ports. We offer bulk food-grade drums (300kg) and private labeling (OEM) for supermarkets and brands."
          : "ஆம்! தமிழ்நாட்டின் பொள்ளாச்சியிலிருந்து உலக நாடுகளுக்கு ஏற்றுமதி செய்கிறோம். சென்னை மற்றும் தூத்துக்குடி துறைமுகங்களுடன் இணைக்கப்பட்டுள்ளோம். பிரைவேட் லேபிளிங் மற்றும் மொத்த விற்பனைக்கு நாங்கள் தயாராக உள்ளோம்.",
    },
    {
      label: language === "en" ? "FSSAI & Labs" : "சான்றிதழ்கள்",
      reply:
        language === "en"
          ? "Our processing facility in Pollachi is fully registered with FSSAI, certified under ISO standards, and we test all honey batches for moisture, pollen, and purity markers to meet domestic and export criteria."
          : "பொள்ளாச்சியில் உள்ள எங்களது தொழிற்சாலை FSSAI மற்றும் ISO தரச் சான்றிதழ்களைப் பெற்றுள்ளது. உள்நாட்டு மற்றும் சர்வதேச தரத்திற்கு ஏற்ப அனைத்து தேன் தொகுதிகளும் ஆய்வகத்தில் சோதிக்கப்படுகின்றன.",
    },
  ];

  const handleSend = (text: string, isQuickReply = false) => {
    if (!text.trim()) return;

    const userMsg: Message = {
      id: Math.random().toString(),
      sender: "user",
      text,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!isQuickReply) setInputValue("");
    setIsTyping(true);

    // Simulate typing delay
    setTimeout(() => {
      let botResponse = "";
      
      if (isQuickReply) {
        botResponse = quickReplies.find((qr) => qr.label === text || qr.reply === text)?.reply || "";
      } else {
        // Simple search query fallback
        const lowerText = text.toLowerCase();
        if (lowerText.includes("pure") || lowerText.includes("purity") || lowerText.includes("organic") || lowerText.includes("சர்க்கரை") || lowerText.includes("தூய்மை")) {
          botResponse = quickReplies[0].reply;
        } else if (lowerText.includes("kurinji") || lowerText.includes("குறிஞ்சி")) {
          botResponse = quickReplies[1].reply;
        } else if (lowerText.includes("export") || lowerText.includes("bulk") || lowerText.includes("oem") || lowerText.includes("ஏற்றுமதி") || lowerText.includes("மொத்த")) {
          botResponse = quickReplies[2].reply;
        } else if (lowerText.includes("certificate") || lowerText.includes("fssai") || lowerText.includes("iso") || lowerText.includes("சான்றிதழ்")) {
          botResponse = quickReplies[3].reply;
        } else {
          botResponse =
            language === "en"
              ? "That is a great question. Because this is a demo corporate website, I am pre-programmed with key business facts. For custom questions, please submit an enquiry on our Contact page or call our team."
              : "நல்ல கேள்வி! இது ஒரு மாதிரி இணையதளம் என்பதால், முக்கிய வணிகத் தகவல்களை மட்டுமே நான் கொண்டுள்ளேன். மேலும் விவரங்களுக்கு எங்களது தொடர்பு பக்கத்தில் படிவத்தை சமர்ப்பிக்கவும்.";
        }
      }

      const botMsg: Message = {
        id: Math.random().toString(),
        sender: "bot",
        text: botResponse,
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, botMsg]);
      setIsTyping(false);
    }, 1200);
  };

  return (
    <div className="fixed bottom-6 right-6 z-40 font-sans">
      <AnimatePresence>
        {/* Floating Bubble Icon */}
        {!isOpen && (
          <motion.button
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            onClick={() => setIsOpen(true)}
            className="p-4 rounded-full bg-brand-gold text-brand-dark shadow-2xl hover:bg-amber-600 transition-all flex items-center justify-center cursor-pointer group"
            aria-label="Open chat assistant"
          >
            <MessageSquare className="w-6 h-6 group-hover:rotate-12 transition-transform" />
            <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-300 ease-out font-sans font-bold text-xs uppercase pl-0 group-hover:pl-2 tracking-wider">
              {language === "en" ? "Chat Purity" : "தேன் கேளுங்கள்"}
            </span>
          </motion.button>
        )}

        {/* Expanded Chat Box */}
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.9 }}
            transition={{ type: "spring", stiffness: 350, damping: 25 }}
            className="w-[90vw] sm:w-[380px] h-[500px] rounded-2xl glass-effect shadow-2xl flex flex-col overflow-hidden border border-brand-green/10 dark:border-brand-gold/10"
          >
            {/* Header */}
            <div className="bg-brand-green text-brand-beige dark:bg-brand-dark px-4 py-3 flex items-center justify-between border-b border-brand-green/10">
              <div className="flex items-center space-x-2">
                <div className="w-2.5 h-2.5 bg-emerald-500 rounded-full animate-pulse" />
                <div>
                  <h4 className="text-sm font-bold tracking-wide flex items-center">
                    Everest Assistant <Sparkles className="w-3.5 h-3.5 text-brand-gold ml-1.5" />
                  </h4>
                  <span className="text-[10px] opacity-75">Demo Virtual Assistant</span>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="p-1 rounded-full hover:bg-brand-white/10 text-brand-beige/80 hover:text-brand-beige"
                aria-label="Close assistant"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Messages Body */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-brand-beige/25 dark:bg-brand-dark/15">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[80%] px-4 py-2.5 rounded-2xl text-xs leading-relaxed ${
                      msg.sender === "user"
                        ? "bg-brand-green text-brand-beige rounded-tr-none dark:bg-brand-gold dark:text-brand-dark font-medium"
                        : "bg-brand-white/80 text-foreground rounded-tl-none border border-brand-green/5 dark:bg-brand-dark/60 dark:border-brand-gold/5 shadow-sm"
                    }`}
                  >
                    {msg.text}
                  </div>
                </div>
              ))}
              {isTyping && (
                <div className="flex justify-start">
                  <div className="bg-brand-white/60 dark:bg-brand-dark/40 border border-brand-green/5 px-4 py-2.5 rounded-2xl rounded-tl-none flex items-center space-x-1.5">
                    <span className="w-1.5 h-1.5 bg-brand-green/40 dark:bg-brand-gold/45 rounded-full animate-bounce" />
                    <span className="w-1.5 h-1.5 bg-brand-green/60 dark:bg-brand-gold/65 rounded-full animate-bounce [animation-delay:0.2s]" />
                    <span className="w-1.5 h-1.5 bg-brand-green/80 dark:bg-brand-gold/85 rounded-full animate-bounce [animation-delay:0.4s]" />
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Quick Replies Panel */}
            {messages.length === 1 && !isTyping && (
              <div className="p-3 bg-brand-beige/10 border-t border-brand-green/5 flex flex-wrap gap-1.5">
                {quickReplies.map((qr) => (
                  <button
                    key={qr.label}
                    onClick={() => handleSend(qr.label, true)}
                    className="text-[10px] font-semibold bg-brand-green/5 hover:bg-brand-gold/10 hover:text-brand-gold text-brand-green dark:text-brand-beige dark:bg-brand-white/5 border border-brand-green/10 dark:border-brand-beige/10 px-2.5 py-1.5 rounded-full transition-all cursor-pointer"
                  >
                    {qr.label}
                  </button>
                ))}
              </div>
            )}

            {/* Message Input bar */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSend(inputValue);
              }}
              className="p-3 border-t border-brand-green/5 dark:border-brand-gold/5 bg-brand-white dark:bg-brand-dark flex items-center space-x-2"
            >
              <input
                type="text"
                placeholder={language === "en" ? "Ask a question..." : "கேள்வி கேளுங்கள்..."}
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                className="flex-1 px-4 py-2 text-xs rounded-full border border-brand-green/15 dark:border-brand-gold/15 bg-brand-beige/10 dark:bg-brand-dark/20 text-foreground focus:outline-none focus:ring-1 focus:ring-brand-gold"
              />
              <button
                type="submit"
                disabled={!inputValue.trim()}
                className="p-2 rounded-full bg-brand-green text-brand-beige dark:bg-brand-gold dark:text-brand-dark disabled:opacity-40 hover:bg-emerald-900 dark:hover:bg-amber-600 transition-colors cursor-pointer"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
