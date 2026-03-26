"use client";
import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Product } from '@/components/ui/ProductCard';

type CartItem = {
  product: Product;
  quantity: number;
};

type ShopContextType = {
  cartItems: CartItem[];
  addToCart: (product: Product) => void;
  removeFromCart: (productId: string) => void;
  isCartOpen: boolean;
  setIsCartOpen: (isOpen: boolean) => void;
  recommendations: Product[];
};

const mockProducts: Product[] = [
  { id: '1', name: 'Premium Organic Whole Milk', category: 'Dairy', price: 4.99, weight: '1 Gallon' },
  { id: '2', name: 'Fresh Garden Strawberries', category: 'Produce', price: 3.49, weight: '500g' },
  { id: '3', name: 'Artisanal Sourdough Bread', category: 'Bakery', price: 5.99, weight: '1 Loaf' },
  { id: '4', name: 'Signature Cold Brew', category: 'Beverages', price: 4.50, weight: '12 fl oz' },
  { id: '5', name: 'Free Range Eggs', category: 'Dairy', price: 6.99, weight: '1 Dozen' },
  { id: '6', name: 'Avocado Hass', category: 'Produce', price: 1.99, weight: '1 Each' },
];

const ShopContext = createContext<ShopContextType | undefined>(undefined);

export function ShopProvider({ children }: { children: ReactNode }) {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const addToCart = (product: Product) => {
    setCartItems(prev => {
      const existing = prev.find(item => item.product.id === product.id);
      if (existing) {
        return prev.map(item => item.product.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { product, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const removeFromCart = (productId: string) => {
    setCartItems(prev => prev.filter(item => item.product.id !== productId));
  };

  const recommendations = mockProducts.filter(p => !cartItems.some(item => item.product.id === p.id)).slice(0, 4);

  return (
    <ShopContext.Provider value={{ cartItems, addToCart, removeFromCart, isCartOpen, setIsCartOpen, recommendations }}>
      {children}
    </ShopContext.Provider>
  );
}

export const useShop = () => {
  const context = useContext(ShopContext);
  if (!context) throw new Error("useShop must be used within ShopProvider");
  return context;
};

export const useAllProducts = () => mockProducts;
