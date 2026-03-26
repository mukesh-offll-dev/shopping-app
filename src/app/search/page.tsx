"use client";
import React, { useState } from 'react';
import { SearchInput } from '@/components/ui/SearchInput';
import { AiSuggestionBox } from '@/components/ui/AiSuggestionBox';
import { ProductCard } from '@/components/ui/ProductCard';
import { useAllProducts, useShop } from '@/context/ShopContext';

export default function SearchPage() {
  const [query, setQuery] = useState('');
  const [hasSearched, setHasSearched] = useState(false);
  const products = useAllProducts();
  const { addToCart } = useShop();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      setHasSearched(true);
    }
  };

  return (
    <div className="p-4 md:p-8 space-y-8 min-h-[80vh] flex flex-col pt-12 animate-in fade-in duration-500">
      <div className="w-full space-y-8">
        <h1 className="font-manrope text-4xl font-extrabold text-on-surface tracking-tight">What are you looking for?</h1>
        <form onSubmit={handleSearch}>
          <SearchInput 
            placeholder="E.g., ingredients for avocado toast..." 
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            autoFocus
          />
        </form>

        {hasSearched ? (
          <div className="space-y-8 animate-in slide-in-from-bottom-8 duration-500 fade-in delay-150 fill-mode-both">
             <AiSuggestionBox message={`Based on your search for "${query}", I've curated these perfect pairings for a healthy and delicious meal.`} />
             <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
               {products.slice(0, 4).map(p => (
                 <ProductCard key={p.id} product={p} onAdd={addToCart} />
               ))}
             </div>
          </div>
        ) : (
          <div className="pt-8 animate-in fade-in duration-300">
            <h3 className="font-manrope text-lg font-bold text-on-surface mb-4">Popular AI Prompts</h3>
            <div className="flex flex-wrap gap-3">
              {['Healthy Breakfast under $20', 'Organic Dairy Essentials', 'Quick Snacks for Kids', 'Fresh Produce for Salad'].map(term => (
                <button 
                  key={term} 
                  onClick={() => { setQuery(term); setHasSearched(true); }}
                  className="px-5 py-2.5 bg-surface-container-high hover:bg-surface-container-highest text-on-surface-variant hover:text-on-surface rounded-full text-sm font-inter transition-all duration-200"
                >
                  {term}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
