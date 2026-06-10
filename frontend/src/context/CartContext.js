import React, { createContext, useState, useContext, useEffect } from 'react';
import { useUser } from './UserContext';
import { cartAPI } from '../config/api';

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const { user } = useUser();

  useEffect(() => {
    if (user?.id) {
      fetchCart();
    }
  }, [user?.id]);

  const fetchCart = async () => {
    if (!user?.id) return;
    try {
      setLoading(true);
      const response = await cartAPI.getCart(user.id);
      setCart(response.data);
      setError(null);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const addToCart = async (productId, quantity) => {
    if (!user?.id) {
      setError('Login required');
      return;
    }
    try {
      setLoading(true);
      const response = await cartAPI.addItem(user.id, productId, quantity);
      setCart(response.data);
      setError(null);
    } catch (err) {
      setError(err.response?.data?.message || err.message);
    } finally {
      setLoading(false);
    }
  };

  const removeFromCart = async (productId) => {
    if (!user?.id) return;
    try {
      setLoading(true);
      const response = await cartAPI.removeItem(user.id, productId);
      setCart(response.data);
      setError(null);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const updateCartQuantity = async (productId, quantity) => {
    if (!user?.id) return;
    try {
      setLoading(true);
      const response = await cartAPI.updateQuantity(user.id, productId, quantity);
      setCart(response.data);
      setError(null);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const clearCart = async () => {
    if (!user?.id) return;
    try {
      setLoading(true);
      const response = await cartAPI.clearCart(user.id);
      setCart(response.data);
      setError(null);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        loading,
        error,
        addToCart,
        removeFromCart,
        updateCartQuantity,
        clearCart,
        fetchCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within CartProvider');
  }
  return context;
};
