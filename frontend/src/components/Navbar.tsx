"use client";
import React, { useState } from 'react';
import { ShoppingCart, Menu, Phone } from 'lucide-react';
import { useCartStore } from '@/store/useCartStore';
import Cart from './Cart';

export default function Navbar() {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const items = useCartStore((state: any) => state.items);
  const itemCount = items.reduce((acc: number, item: any) => acc + item.quantity, 0);

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 glass-morphism py-4 px-6 md:px-12 flex items-center justify-between">
        <div className="flex items-center gap-3 group cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          <div className="relative">
            <div className="absolute -inset-2 bg-primary/20 rounded-lg blur-lg group-hover:bg-primary/30 transition-all duration-500 opacity-0 group-hover:opacity-100" />
            <img
              src="/logo.png"
              alt="Bushra Chicken Centre"
              className="h-10 w-auto relative z-10 hover:scale-110 transition-all duration-500"
            />
          </div>
          <h1 className="text-xl md:text-2xl font-display font-bold text-accent tracking-tight group-hover:text-primary transition-colors">
            BUSHRA <span className="text-primary group-hover:text-accent transition-colors">CHICKEN</span>
          </h1>
        </div>

        <div className="hidden md:flex items-center gap-8 font-medium text-gray-600">
          <a href="#" className="hover:text-primary transition-colors">Home</a>
          <a href="#menu" className="hover:text-primary transition-colors">Menu</a>
          <a href="#about" className="hover:text-primary transition-colors">About Us</a>
          <a href="#contact" className="hover:text-primary transition-colors">Contact</a>
        </div>

        <div className="flex items-center gap-4">
          <button
            onClick={() => setIsCartOpen(true)}
            className="p-2 relative text-gray-700 hover:text-primary transition-colors"
          >
            <ShoppingCart className="w-6 h-6" />
            {itemCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-secondary text-white text-[10px] w-5 h-5 rounded-full flex items-center justify-center font-bold animate-bounce shadow-md">
                {itemCount}
              </span>
            )}
          </button>
          <button className="md:hidden p-2">
            <Menu className="w-6 h-6" />
          </button>
          <a href="tel:+918867929264" className="hidden md:flex btn-primary !py-2 !px-4 text-sm">
            <Phone className="w-4 h-4" />
            Call Now
          </a>
        </div>
      </nav>

      <Cart isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </>
  );
}
