'use client'
import React, { createContext, useState, useContext, ReactNode, useEffect } from 'react';

// Interfaces para tipagem dos dados
interface CartItem {
  id: number;
  name: string;
  price: number;
  image: string;
  quantity: number;
}

interface Order {
  id: string;
  date: string;
  items: CartItem[];
  total: number;
}

interface CartContextData {
  cart: CartItem[];
  orders: Order[];
  addToCart: (product: any) => void;
  decreaseQuantity: (productId: number) => void;
  removeItemCompletely: (productId: number) => void;
  clearCart: () => void;
  saveOrder: () => void;
  cartTotal: number;
}

const CartContext = createContext<CartContextData>({} as CartContextData);

export const CartProvider = ({ children }: { children: ReactNode }) => {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);

  // 1. Efeito para carregar dados do localStorage ao iniciar a aplicação
  useEffect(() => {
    const savedCart = localStorage.getItem('@Marketplace:cart');
    const savedOrders = localStorage.getItem('@Marketplace:orders');

    if (savedCart) setCart(JSON.parse(savedCart));
    if (savedOrders) setOrders(JSON.parse(savedOrders));
  }, []);

  // 2. Efeito para salvar no localStorage sempre que houver mudanças
  useEffect(() => {
    localStorage.setItem('@Marketplace:cart', JSON.stringify(cart));
    localStorage.setItem('@Marketplace:orders', JSON.stringify(orders));
  }, [cart, orders]);

  const addToCart = (product: any) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find((item) => item.id === product.id);
      if (existingItem) {
        return prevCart.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prevCart, { ...product, quantity: 1 }];
    });
  };

  const decreaseQuantity = (productId: number) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find((item) => item.id === productId);
      if (existingItem && existingItem.quantity > 1) {
        return prevCart.map((item) =>
          item.id === productId ? { ...item, quantity: item.quantity - 1 } : item
        );
      }
      return prevCart.filter((item) => item.id !== productId);
    });
  };

  const removeItemCompletely = (productId: number) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== productId));
  };

  const clearCart = () => {
    setCart([]);
  };

  const cartTotal = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);

  const saveOrder = () => {
    if (cart.length === 0) return;

    const newOrder: Order = {
      id: Math.random().toString(36).substr(2, 9).toUpperCase(),
      date: new Date().toLocaleDateString('pt-BR'),
      items: [...cart],
      total: cartTotal,
    };
    
    setOrders((prev) => [newOrder, ...prev]);
  };

  return (
    <CartContext.Provider 
      value={{ 
        cart, 
        orders, 
        addToCart, 
        decreaseQuantity, 
        removeItemCompletely, 
        clearCart, 
        saveOrder, 
        cartTotal 
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
export default CartContext;