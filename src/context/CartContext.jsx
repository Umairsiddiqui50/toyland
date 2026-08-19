import React, { createContext, useState, useContext } from 'react';

const CartContext = createContext();

export const useCart = () => useContext(CartContext);

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);
  const [toastMessage, setToastMessage] = useState(null);

  const showToast = (message) => {
    setToastMessage(message);
    setTimeout(() => {
      setToastMessage(null);
    }, 3000);
  };

  const addToCart = (toy, qty = 1) => {
    setCartItems(prevItems => {
      const existingItem = prevItems.find(item => item.id === toy.id);
      if (existingItem) {
        return prevItems.map(item => 
          item.id === toy.id ? { ...item, quantity: item.quantity + qty } : item
        );
      }
      return [...prevItems, { ...toy, quantity: qty }];
    });
    showToast(<span>✅ Added <strong style={{ color: '#fff', textDecoration: 'underline' }}>{toy.name}</strong> to Cart!</span>);
  };

  const removeFromCart = (toyId) => {
    setCartItems(prevItems => prevItems.filter(item => item.id !== toyId));
  };

  const updateQuantity = (toyId, quantity) => {
    if (quantity < 1) {
      removeFromCart(toyId);
      return;
    }
    setCartItems(prevItems => 
      prevItems.map(item => item.id === toyId ? { ...item, quantity } : item)
    );
  };

  const getCartCount = () => {
    return cartItems.reduce((total, item) => total + item.quantity, 0);
  };

  const getCartTotal = () => {
    return cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  return (
    <CartContext.Provider value={{ cartItems, addToCart, removeFromCart, updateQuantity, getCartCount, getCartTotal }}>
      {children}
      {/* Global Toast Notification */}
      {toastMessage && (
        <div style={{
          position: 'fixed',
          bottom: '2rem',
          right: '2rem',
          backgroundColor: '#1e293b',
          color: '#f8fafc',
          padding: '1rem 1.5rem',
          borderRadius: '12px',
          boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.2)',
          fontSize: '1rem',
          fontWeight: '600',
          zIndex: 9999,
          animation: 'slideUp 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
          display: 'flex',
          alignItems: 'center',
          gap: '0.8rem',
          border: '1px solid #334155'
        }}>
          {toastMessage}
        </div>
      )}
    </CartContext.Provider>
  );
};
