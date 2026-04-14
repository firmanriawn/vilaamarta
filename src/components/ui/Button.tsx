import React from 'react';
import { useTheme } from '@/context/ThemeContext';
import { cn } from '@/lib/utils';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline';
  size?: 'sm' | 'md' | 'lg';
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', ...props }, ref) => {
    const { theme } = useTheme();

    const baseStyles = "inline-flex items-center justify-center font-medium transition-all duration-300 focus:outline-none disabled:opacity-50 disabled:pointer-events-none";
    
    // Theme-specific border radius
    const radiusStyles = {
      tropical: "rounded-full",
      luxury: "rounded-none",
      scandi: "rounded-md",
      bento: "rounded-[12px]"
    };

    const sizeStyles = {
      sm: "h-9 px-4 text-sm",
      md: "h-11 px-6 text-base",
      lg: "h-14 px-8 text-lg"
    };

    // Theme-specific variants
    const variants = {
      tropical: {
        primary: "bg-[var(--color-primary)] text-white hover:bg-[var(--color-primary-light)] shadow-md hover:shadow-lg hover:-translate-y-0.5",
        secondary: "bg-[var(--color-secondary)] text-[var(--color-primary)] hover:bg-[#c8e6c9]",
        outline: "border-2 border-[var(--color-primary)] text-[var(--color-primary)] hover:bg-[var(--color-secondary)]"
      },
      luxury: {
        primary: "bg-[var(--color-primary)] text-black hover:bg-[var(--color-primary-light)] uppercase tracking-widest text-sm",
        secondary: "bg-transparent border border-[var(--color-primary)] text-[var(--color-primary)] hover:bg-[var(--color-primary)] hover:text-black uppercase tracking-widest text-sm",
        outline: "border border-[var(--color-text-muted)] text-[var(--color-text)] hover:border-[var(--color-primary)] uppercase tracking-widest text-sm"
      },
      scandi: {
        primary: "bg-[var(--color-primary)] text-white hover:bg-[var(--color-primary-light)] shadow-sm",
        secondary: "bg-[var(--color-secondary)] text-[var(--color-text)] hover:bg-gray-300",
        outline: "border border-[var(--color-secondary)] text-[var(--color-text)] hover:bg-[var(--color-secondary)]"
      },
      bento: {
        primary: "bg-[var(--color-primary)] text-white hover:bg-[var(--color-primary-light)] shadow-sm",
        secondary: "bg-[var(--color-secondary)] text-[var(--color-primary)] hover:bg-[#d8e0d3]",
        outline: "border border-[#EEE] text-[var(--color-text)] hover:border-[var(--color-primary)]"
      }
    };

    return (
      <button
        ref={ref}
        className={cn(
          baseStyles,
          radiusStyles[theme],
          sizeStyles[size],
          variants[theme][variant],
          className
        )}
        {...props}
      />
    );
  }
);

Button.displayName = 'Button';
