"use client";
import React from 'react';
import { ShopProvider } from '@/context/ShopContext';
import { MainLayout } from '@/components/MainLayout';

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ShopProvider>
      <MainLayout>
        {children}
      </MainLayout>
    </ShopProvider>
  );
}
