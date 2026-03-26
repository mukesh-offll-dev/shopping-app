"use client";
import React, { useState } from 'react';
import { useAllProducts, useShop } from '@/context/ShopContext';
import { ProductCard } from '@/components/ui/ProductCard';
import { SelectionChip } from '@/components/ui/SelectionChip';
import Link from 'next/link';
import { Button } from '@/components/ui/Button';

export default function Home() {
  const products = useAllProducts();
  const { addToCart } = useShop();
  const [activeCategory, setActiveCategory] = useState('All');

  const categories = ['All', 'Dairy', 'Produce', 'Bakery', 'Beverages'];

  const filteredProducts = activeCategory === 'All' 
    ? products 
    : products.filter(p => p.category === activeCategory);

  return (
    <div className="p-4 md:p-8 space-y-12 animate-in fade-in duration-500">
      <section className="space-y-6 pt-4">
        <h1 className="font-manrope text-5xl md:text-6xl lg:text-[4rem] leading-[1.1] font-extrabold tracking-tight text-on-surface">
          Shop Smart.<br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-primary-container">
            Get Instant<br />Recommendations.
          </span>
        </h1>
        <p className="font-inter text-lg text-on-surface-variant max-w-xl leading-relaxed">
          Our AI-driven curator learns your preferences to bring the store to your doorstep, perfectly tailored to your lifestyle.
        </p>
        <div className="pt-2">
          <Link href="/search">
             <Button>Try AI Search</Button>
          </Link>
        </div>
      </section>

      <section className="space-y-6 py-4">
        <div className="flex items-center justify-between">
           <h2 className="font-manrope text-2xl font-bold text-on-surface">Curated Categories</h2>
        </div>
        <div className="flex overflow-x-auto pb-4 gap-3 no-scrollbar scroll-smooth">
          {categories.map(cat => (
            <SelectionChip 
              key={cat} 
              selected={activeCategory === cat} 
              onClick={() => setActiveCategory(cat)}
            >
              {cat}
            </SelectionChip>
          ))}
        </div>
      </section>

      <section className="space-y-6">
        <div className="flex items-center justify-between">
           <h2 className="font-manrope text-2xl font-bold text-on-surface">Trending Recommendations</h2>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {filteredProducts.map(product => (
            <ProductCard key={product.id} product={product} onAdd={addToCart} />
          ))}
        </div>
      </section>
    </div>
  );
}
