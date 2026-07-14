"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

type AccordionItemProps = {
  id: string;
  title: string;
  children: React.ReactNode;
  isOpen?: boolean;
  onToggle?: () => void;
};

export function AccordionItem({ title, children, isOpen, onToggle }: AccordionItemProps) {
  return (
    <div className="border-b border-brand-green/10 dark:border-brand-gold/10 py-3">
      <button
        onClick={onToggle}
        className="flex w-full items-center justify-between py-3 text-left font-medium transition-all hover:text-brand-gold group cursor-pointer"
      >
        <span className="font-sans font-semibold text-brand-green dark:text-brand-beige group-hover:text-brand-gold transition-colors pr-4">
          {title}
        </span>
        <ChevronDown
          className={`h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-300 ${
            isOpen ? "rotate-180 text-brand-gold" : "group-hover:text-brand-gold"
          }`}
        />
      </button>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <div className="pb-4 pt-1 pr-6 text-sm leading-relaxed text-muted-foreground opacity-90">
              {children}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

type AccordionProps = {
  items: Array<{ id: string; title: string; content: React.ReactNode }>;
  className?: string;
  allowMultiple?: boolean;
};

export function Accordion({ items, className = "", allowMultiple = false }: AccordionProps) {
  const [openItems, setOpenItems] = useState<Record<string, boolean>>({});

  const handleToggle = (id: string) => {
    setOpenItems((prev) => {
      if (allowMultiple) {
        return { ...prev, [id]: !prev[id] };
      } else {
        const isCurrentlyOpen = prev[id];
        return { [id]: !isCurrentlyOpen };
      }
    });
  };

  return (
    <div className={`w-full ${className}`}>
      {items.map((item) => (
        <AccordionItem
          key={item.id}
          id={item.id}
          title={item.title}
          isOpen={!!openItems[item.id]}
          onToggle={() => handleToggle(item.id)}
        >
          {item.content}
        </AccordionItem>
      ))}
    </div>
  );
}
export default Accordion;
