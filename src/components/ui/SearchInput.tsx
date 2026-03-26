import React from 'react';

type SearchInputProps = React.InputHTMLAttributes<HTMLInputElement>;

export function SearchInput({ className = '', ...props }: SearchInputProps) {
  return (
    <div className={`relative flex items-center w-full ${className}`}>
      <svg className="absolute left-4 w-5 h-5 text-on-surface-variant pointer-events-none" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
      </svg>
      <input
        type="text"
        className="w-full bg-surface-container-high text-on-surface placeholder-on-surface-variant rounded-[2rem] py-3.5 pl-12 pr-4 outline-none transition-all duration-300 focus:bg-surface-container-lowest focus:ring-2 focus:ring-primary/40 font-inter"
        {...props}
      />
    </div>
  );
}
