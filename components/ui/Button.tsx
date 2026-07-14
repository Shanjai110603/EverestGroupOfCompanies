"use client";

import React from "react";
import { motion } from "framer-motion";

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "outline" | "ghost" | "gold";
  size?: "sm" | "md" | "lg";
  animate?: boolean;
};

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className = "", variant = "primary", size = "md", animate = true, children, ...props }, ref) => {
    const baseStyle = "inline-flex items-center justify-center font-sans font-medium rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-brand-gold focus:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none cursor-pointer";
    
    const variants = {
      primary: "bg-brand-green text-brand-beige hover:bg-emerald-900 border border-transparent shadow-md",
      secondary: "bg-brand-beige text-brand-green hover:bg-[#FFF2D7] border border-brand-green/20",
      outline: "bg-transparent text-brand-green hover:bg-brand-green/5 border border-brand-green/30 dark:text-brand-beige dark:hover:bg-brand-beige/5 dark:border-brand-beige/30",
      ghost: "bg-transparent text-foreground hover:bg-brand-green/5 dark:hover:bg-brand-white/5",
      gold: "bg-brand-gold text-brand-dark hover:bg-amber-600 border border-transparent shadow-md font-semibold",
    };

    const sizes = {
      sm: "px-4 py-2 text-xs",
      md: "px-6 py-3 text-sm",
      lg: "px-8 py-4 text-base",
    };

    const classes = `${baseStyle} ${variants[variant]} ${sizes[size]} ${className}`;

    if (animate) {
      return (
        <motion.button
          ref={ref}
          whileHover={{ scale: 1.03, y: -2 }}
          whileTap={{ scale: 0.98 }}
          transition={{ type: "spring", stiffness: 400, damping: 15 }}
          className={classes}
          {...(props as any)}
        >
          {children}
        </motion.button>
      );
    }

    return (
      <button ref={ref} className={classes} {...props}>
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";
export default Button;
