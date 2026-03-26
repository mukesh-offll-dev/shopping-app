import React from 'react';

type SelectionChipProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  selected?: boolean;
};

export function SelectionChip({ selected, className = '', children, ...props }: SelectionChipProps) {
  const baseClasses = "inline-flex items-center justify-center px-4 py-2 rounded-full font-inter text-sm font-medium transition-colors";
  
  const stateClasses = selected
    ? "bg-secondary text-on-secondary shadow-md"
    : "bg-surface-container-highest text-on-surface-variant hover:bg-surface-container-low";

  return (
    <button className={`${baseClasses} ${stateClasses} ${className}`} {...props}>
      {children}
    </button>
  );
}
