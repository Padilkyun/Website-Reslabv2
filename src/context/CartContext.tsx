'use client';

import { createContext, useContext, useState, ReactNode } from 'react';

interface Barang {
  id: number;
  name: string;
  image?: string;
  quantity: number;
  category: {
    name: string;
  };
}

interface CartItem {
  barang: Barang;
  quantity: number;
}

interface CartContextType {
  cart: CartItem[];
  addToCart: (barang: Barang, qty: number) => void;
  removeFromCart: (barangId: number) => void;
  updateQuantity: (barangId: number, qty: number) => void;
  clearCart: () => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};

interface CartProviderProps {
  children: ReactNode;
}

export const CartProvider: React.FC<CartProviderProps> = ({ children }) => {
  const [cart, setCart] = useState<CartItem[]>([]);

  const addToCart = (barang: Barang, qty: number) => {
    if (qty <= 0 || qty > barang.quantity) return;
    setCart(prev => {
      const existing = prev.find(item => item.barang.id === barang.id);
      if (existing) {
        return prev.map(item =>
          item.barang.id === barang.id ? { ...item, quantity: item.quantity + qty } : item
        );
      } else {
        return [...prev, { barang, quantity: qty }];
      }
    });
  };

  const removeFromCart = (barangId: number) => {
    setCart(prev => prev.filter(item => item.barang.id !== barangId));
  };

  const updateQuantity = (barangId: number, qty: number) => {
    if (qty <= 0) {
      removeFromCart(barangId);
      return;
    }
    setCart(prev => prev.map(item =>
      item.barang.id === barangId ? { ...item, quantity: qty } : item
    ));
  };

  const clearCart = () => {
    setCart([]);
  };

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart, updateQuantity, clearCart }}>
      {children}
    </CartContext.Provider>
  );
};
