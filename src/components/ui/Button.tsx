import React from 'react';

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'primary' | 'secondary' | 'ghost';
  fullWidth?: boolean;
};

export function Button({ variant = 'primary', fullWidth, className = '', children, ...props }: ButtonProps) {
  const baseClasses = "inline-flex items-center justify-center font-inter font-medium transition-all duration-200 ease-out hover:scale-[1.02] active:scale-[0.98]";
  
  const variants = {
    primary: "gradient-primary text-on-primary rounded-[3rem] px-6 py-3 shadow-glow",
    secondary: "bg-primary-fixed text-on-primary-fixed rounded-[3rem] px-6 py-3",
    ghost: "text-primary hover:bg-surface-container-low rounded-xl px-4 py-2",
  };

  const widthClass = fullWidth ? "w-full" : "";

  return (
    <button className={`${baseClasses} ${variants[variant]} ${widthClass} ${className}`} {...props}>
      {children}
    </button>
  );
}
