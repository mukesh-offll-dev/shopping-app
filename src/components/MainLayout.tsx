"use client";
import React from 'react';
import { Header } from '@/components/layout/Header';
import { CartDrawer } from '@/components/layout/CartDrawer';
import { useShop } from '@/context/ShopContext';

export function MainLayout({ children }: { children: React.ReactNode }) {
  const { cartItems, isCartOpen, setIsCartOpen, removeFromCart, recommendations, addToCart } = useShop();

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen flex flex-col bg-background relative overflow-hidden">
      <Header cartCount={cartCount} onCartClick={() => setIsCartOpen(true)} />
      <main className="flex-1 w-full mx-auto md:max-w-md lg:max-w-2xl xl:max-w-4xl pb-24">
        {children}
      </main>
      <CartDrawer 
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        recommendations={recommendations}
        onAddRecommendation={addToCart}
        onRemoveItem={removeFromCart}
      />
    </div>
  );
}
