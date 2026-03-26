import React from 'react';
import Link from 'next/link';

export function Header({ cartCount, onCartClick }: { cartCount: number, onCartClick: () => void }) {
  return (
    <header className="sticky top-0 z-40 w-full glass px-4 py-4 flex items-center justify-between border-b border-outline-variant/20">
      <Link href="/" className="font-manrope text-2xl font-extrabold tracking-tighter text-on-surface">
        Smart<span className="text-primary italic border-b-2 border-secondary">Shop</span>
      </Link>
      
      <div className="flex items-center space-x-2">
        <Link href="/search" className="p-2.5 text-on-surface-variant hover:text-on-surface transition-colors rounded-full hover:bg-surface-container-highest">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
        </Link>
        
        <button onClick={onCartClick} className="relative p-2.5 text-on-surface-variant hover:text-on-surface transition-colors rounded-full hover:bg-surface-container-highest">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" /></svg>
          {cartCount > 0 && (
            <span className="absolute top-1 right-1 inline-flex items-center justify-center min-w-[18px] h-[18px] text-[10px] font-bold leading-none text-white transform translate-x-1/4 -translate-y-1/4 bg-primary rounded-full px-1 border-2 border-surface-container-lowest shadow-sm">
              {cartCount}
            </span>
          )}
        </button>
      </div>
    </header>
  );
}
