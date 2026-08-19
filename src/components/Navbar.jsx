import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { getCartCount } = useCart();
  const { isLoggedIn, user, logout } = useAuth();
  const count = getCartCount();
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      // If we're at the very top, always show it
      if (currentScrollY < 50) {
        setIsVisible(true);
      } else if (currentScrollY > lastScrollY) {
        // Scrolling down
        setIsVisible(false);
      } else {
        // Scrolling up
        setIsVisible(true);
      }

      setLastScrollY(currentScrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY]);

  return (
    <nav className="glass-nav nav-wrapper" style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      zIndex: 1000,
      padding: '1rem 2rem',
      transition: 'transform 0.3s ease-in-out',
      transform: isVisible ? 'translateY(0)' : 'translateY(-100%)'
    }}>
      <div className="nav-links">
        <Link to="/" style={{ fontSize: '2rem', fontFamily: 'var(--font-heading)', color: 'var(--color-primary)', textDecoration: 'none', fontWeight: '800' }}>
          <span style={{ display: 'inline-block', marginRight: '5px', animation: 'float 3s ease-in-out infinite' }}>🧸</span> Toyland
        </Link>
        <div className="nav-menu">
          <Link to="/toys" className="nav-link">All Toys</Link>
          <Link to="/toys?category=educational" className="nav-link">Educational</Link>
          <Link to="/toys?category=outdoor" className="nav-link">Outdoor Toys</Link>
        </div>
      </div>

      <div className="nav-actions">
        {isLoggedIn ? (
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <span style={{ fontWeight: 'bold', color: 'var(--color-primary)' }}>Hi, {user?.name}!</span>
            <button onClick={logout} className="btn btn-secondary" style={{ padding: '0.5rem 1rem', fontSize: '1rem', border: 'none' }}>Logout</button>
          </div>
        ) : (
          <Link to="/login" className="btn btn-secondary" style={{ padding: '0.6rem 1.5rem', fontSize: '1rem' }}>Login</Link>
        )}
        <Link to="/cart" style={{ fontSize: '1.5rem', position: 'relative', textDecoration: 'none', marginLeft: '1rem' }}>
          🛒
          {count > 0 && (
            <span style={{
              position: 'absolute',
              top: '-5px',
              right: '-10px',
              background: 'var(--color-primary)',
              color: 'white',
              borderRadius: '50%',
              padding: '2px 6px',
              fontSize: '0.75rem',
              fontFamily: 'var(--font-heading)'
            }}>{count}</span>
          )}
        </Link>
      </div>
    </nav>
  );
}
