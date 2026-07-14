"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

type CarouselProps = {
  items: React.ReactNode[];
  className?: string;
  autoplay?: boolean;
  interval?: number;
};

const slideVariants = {
  enter: (direction: number) => ({
    x: direction > 0 ? 300 : -300,
    opacity: 0,
  }),
  center: {
    zIndex: 1,
    x: 0,
    opacity: 1,
  },
  exit: (direction: number) => ({
    zIndex: 0,
    x: direction < 0 ? 300 : -300,
    opacity: 0,
  }),
};

export function Carousel({ items, className = "", autoplay = true, interval = 5000 }: CarouselProps) {
  const [[page, direction], setPage] = useState([0, 0]);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const activeIndex = ((page % items.length) + items.length) % items.length;

  const slide = (newDirection: number) => {
    setPage([page + newDirection, newDirection]);
  };

  const resetTimer = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    if (autoplay) {
      timerRef.current = setInterval(() => {
        slide(1);
      }, interval);
    }
  };

  useEffect(() => {
    resetTimer();
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [page, autoplay, interval]);

  if (!items || items.length === 0) return null;

  return (
    <div className={`relative overflow-hidden w-full ${className}`}>
      {/* Slides Container */}
      <div className="relative flex justify-center items-center min-h-[400px] w-full px-12">
        <AnimatePresence initial={false} custom={direction} mode="wait">
          <motion.div
            key={page}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{
              x: { type: "spring", stiffness: 300, damping: 30 },
              opacity: { duration: 0.2 },
            }}
            className="w-full h-full flex justify-center items-center absolute"
          >
            {items[activeIndex]}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Navigation Arrows */}
      <button
        onClick={() => {
          slide(-1);
          resetTimer();
        }}
        className="absolute left-2 top-1/2 -translate-y-1/2 p-2 rounded-full glass-effect text-brand-green dark:text-brand-gold hover:bg-brand-green hover:text-brand-beige dark:hover:bg-brand-gold dark:hover:text-brand-dark transition-all z-10 cursor-pointer shadow-md"
        aria-label="Previous slide"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>

      <button
        onClick={() => {
          slide(1);
          resetTimer();
        }}
        className="absolute right-2 top-1/2 -translate-y-1/2 p-2 rounded-full glass-effect text-brand-green dark:text-brand-gold hover:bg-brand-green hover:text-brand-beige dark:hover:bg-brand-gold dark:hover:text-brand-dark transition-all z-10 cursor-pointer shadow-md"
        aria-label="Next slide"
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      {/* Pagination Dots */}
      <div className="flex justify-center space-x-2 mt-4">
        {items.map((_, index) => (
          <button
            key={index}
            onClick={() => {
              const diff = index - activeIndex;
              if (diff !== 0) {
                slide(diff);
              }
              resetTimer();
            }}
            className={`w-2.5 h-2.5 rounded-full transition-all cursor-pointer ${
              index === activeIndex
                ? "bg-brand-gold w-6"
                : "bg-brand-green/20 dark:bg-brand-gold/20 hover:bg-brand-green/40 dark:hover:bg-brand-gold/40"
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
export default Carousel;
