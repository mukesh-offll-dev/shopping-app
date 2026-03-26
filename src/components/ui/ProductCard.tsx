import React from 'react';
import Image from 'next/image';

export type Product = {
  id: string;
  name: string;
  category: string;
  price: number;
  image?: string;
  description?: string;
  weight?: string;
};

type ProductCardProps = {
  product: Product;
  onAdd?: (product: Product) => void;
};

export function ProductCard({ product, onAdd }: ProductCardProps) {
  return (
    <div className="bg-surface-container-lowest rounded-2xl p-4 shadow-sm relative group overflow-hidden transition-all duration-300 hover:shadow-glow hover:-translate-y-1">
      <div className="bg-surface-variant rounded-xl p-2 flex items-center justify-center relative aspect-square mb-4">
        {/* Image Placeholder */}
        <div className="w-full h-full bg-surface-container-highest rounded-lg flex items-center justify-center text-on-surface-variant/50">
          <span className="opacity-50">🖼️</span>
        </div>
      </div>
      <div>
        <p className="font-inter text-[10px] text-on-surface-variant mb-1 tracking-wider uppercase font-medium">{product.category}</p>
        <h3 className="font-manrope text-base font-bold text-on-surface leading-snug mb-1 line-clamp-2">{product.name}</h3>
        {product.weight && (
          <p className="font-inter text-xs text-on-surface-variant mb-2">{product.weight}</p>
        )}
        <p className="font-inter font-semibold text-primary mt-2">${product.price.toFixed(2)}</p>
      </div>
      {onAdd && (
        <button
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            onAdd(product);
          }}
          className="absolute bottom-4 right-4 w-10 h-10 rounded-full gradient-primary text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200 shadow-glow"
          aria-label="Add to cart"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="M12 5v14"/></svg>
        </button>
      )}
    </div>
  );
}
