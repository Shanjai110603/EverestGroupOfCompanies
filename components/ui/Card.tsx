import React from "react";

type CardProps = React.HTMLAttributes<HTMLDivElement> & {
  hoverEffect?: boolean;
};

export const Card = React.forwardRef<HTMLDivElement, CardProps>(
  ({ className = "", hoverEffect = true, children, ...props }, ref) => {
    const classes = `rounded-2xl p-6 ${
      hoverEffect ? "glass-card" : "bg-card-bg border border-card-border"
    } ${className}`;

    return (
      <div ref={ref} className={classes} {...props}>
        {children}
      </div>
    );
  }
);

Card.displayName = "Card";

export const CardHeader = ({ className = "", children, ...props }: React.HTMLAttributes<HTMLDivElement>) => (
  <div className={`mb-4 ${className}`} {...props}>
    {children}
  </div>
);

export const CardTitle = ({ className = "", children, ...props }: React.HTMLAttributes<HTMLHeadingElement>) => (
  <h3 className={`font-heading text-xl font-bold tracking-tight text-brand-green dark:text-brand-gold ${className}`} {...props}>
    {children}
  </h3>
);

export const CardDescription = ({ className = "", children, ...props }: React.HTMLAttributes<HTMLParagraphElement>) => (
  <p className={`text-sm text-muted-foreground opacity-85 mt-1 ${className}`} {...props}>
    {children}
  </p>
);

export const CardContent = ({ className = "", children, ...props }: React.HTMLAttributes<HTMLDivElement>) => (
  <div className={`${className}`} {...props}>
    {children}
  </div>
);

export const CardFooter = ({ className = "", children, ...props }: React.HTMLAttributes<HTMLDivElement>) => (
  <div className={`mt-6 pt-4 border-t border-brand-green/5 dark:border-brand-gold/5 flex items-center justify-end ${className}`} {...props}>
    {children}
  </div>
);
export default Card;
