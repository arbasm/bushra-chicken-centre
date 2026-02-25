"use client";
import React, { useState } from 'react';
import { Plus, Minus, ShoppingBag } from 'lucide-react';
import { useCartStore } from '@/store/useCartStore';

interface ProductProps {
  product: {
    _id: string;
    name: string;
    price: number;
    image: string;
    unit: string;
    category: string;
  };
}

export default function ProductCard({ product }: ProductProps) {
  const [quantity, setQuantity] = useState(1);

  const { addItem } = useCartStore();

  return (
    <div className="bg-white rounded-3xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 group">
      <div className="relative h-64 overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute top-4 right-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-xs font-bold text-primary shadow-sm">
          {product.category}
        </div>
      </div>

      <div className="p-6">
        <h3 className="text-xl font-bold text-gray-900 mb-1">{product.name}</h3>
        <p className="text-sm text-gray-500 mb-4">Fresh and hygenic chicken delivered to your door.</p>

        <div className="flex items-center justify-between mb-6">
          <span className="text-2xl font-display font-bold text-primary">₹{product.price} <span className="text-sm text-gray-400 font-normal">/ {product.unit}</span></span>
          <div className="flex items-center gap-3 bg-gray-50 p-2 rounded-xl">
            <button
              onClick={() => setQuantity(Math.max(1, quantity - 1))}
              className="w-8 h-8 rounded-lg bg-white shadow-sm flex items-center justify-center hover:bg-gray-100"
            >
              <Minus className="w-4 h-4" />
            </button>
            <span className="font-bold w-6 text-center">{quantity}</span>
            <button
              onClick={() => setQuantity(quantity + 1)}
              className="w-8 h-8 rounded-lg bg-white shadow-sm flex items-center justify-center hover:bg-gray-100"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>
        </div>

        <button
          onClick={() => addItem(product, quantity)}
          className="w-full btn-secondary"
        >
          <ShoppingBag className="w-5 h-5" />
          Add to Cart
        </button>
      </div>
    </div>
  );
}
