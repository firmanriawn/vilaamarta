import React from 'react';
import { useTheme } from '@/context/ThemeContext';
import { cn } from '@/lib/utils';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  hoverable?: boolean;
}

export const Card = React.forwardRef<HTMLDivElement, CardProps>(
  ({ className, hoverable = false, ...props }, ref) => {
    const { theme } = useTheme();

    const baseStyles = "bg-[var(--color-surface)] overflow-hidden transition-all duration-300";
    
    const themeStyles = {
      tropical: "rounded-[2rem] shadow-[0_8px_30px_rgb(0,0,0,0.04)]",
      luxury: "rounded-none border border-[#333] bg-[#141414]",
      scandi: "rounded-xl shadow-sm border border-[var(--color-secondary)]",
      bento: "rounded-[20px] shadow-[0_4px_24px_rgba(45,90,39,0.04)] bg-[var(--color-surface)]"
    };

    const hoverStyles = hoverable ? {
      tropical: "hover:shadow-[0_20px_40px_rgb(0,0,0,0.08)] hover:-translate-y-1",
      luxury: "hover:border-[var(--color-primary)]",
      scandi: "hover:shadow-md hover:-translate-y-0.5",
      bento: "hover:shadow-[0_8px_32px_rgba(45,90,39,0.08)] hover:-translate-y-1"
    } : {};

    return (
      <div
        ref={ref}
        className={cn(
          baseStyles,
          themeStyles[theme],
          hoverable && hoverStyles[theme],
          className
        )}
        {...props}
      />
    );
  }
);

Card.displayName = 'Card';
