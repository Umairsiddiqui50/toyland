import React from 'react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer style={{ backgroundColor: '#0f1111', color: '#fff', padding: '4rem 2rem 2rem' }}>
      <div className="container" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '3rem', marginBottom: '3rem' }}>
        
        {/* Brand Section */}
        <div>
          <Link to="/" style={{ fontSize: '2rem', fontFamily: 'var(--font-heading)', color: '#d91c5c', textDecoration: 'none', display: 'inline-block', marginBottom: '1rem' }}>
            🧸 Toyland
          </Link>
          <p style={{ color: '#a1a1aa', lineHeight: '1.6' }}>
            Bringing joy, imagination, and endless fun to kids everywhere. Discover the magic of play with our curated collection of premium toys.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 style={{ fontSize: '1.2rem', marginBottom: '1.5rem', color: '#fff' }}>Quick Links</h3>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
            <li><Link to="/toys" style={{ color: '#a1a1aa', textDecoration: 'none', transition: 'color 0.2s' }} onMouseOver={e => e.target.style.color = 'var(--color-primary)'} onMouseOut={e => e.target.style.color = '#a1a1aa'}>Shop All Toys</Link></li>
            <li><Link to="/toys?category=educational" style={{ color: '#a1a1aa', textDecoration: 'none', transition: 'color 0.2s' }} onMouseOver={e => e.target.style.color = 'var(--color-tertiary)'} onMouseOut={e => e.target.style.color = '#a1a1aa'}>Educational Toys</Link></li>
            <li><Link to="/toys?category=outdoor" style={{ color: '#a1a1aa', textDecoration: 'none', transition: 'color 0.2s' }} onMouseOver={e => e.target.style.color = 'var(--color-secondary)'} onMouseOut={e => e.target.style.color = '#a1a1aa'}>Outdoor Fun</Link></li>
          </ul>
        </div>

        {/* Customer Service */}
        <div>
          <h3 style={{ fontSize: '1.2rem', marginBottom: '1.5rem', color: '#fff' }}>Customer Service</h3>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
            <li><Link to="/contact" style={{ color: '#a1a1aa', textDecoration: 'none', transition: 'color 0.2s' }} onMouseOver={e => e.target.style.color = 'var(--color-primary)'} onMouseOut={e => e.target.style.color = '#a1a1aa'}>Contact Us</Link></li>
            <li><span style={{ color: '#a1a1aa', cursor: 'pointer' }} onMouseOver={e => e.target.style.color = 'var(--color-primary)'} onMouseOut={e => e.target.style.color = '#a1a1aa'}>Shipping Policy</span></li>
            <li><span style={{ color: '#a1a1aa', cursor: 'pointer' }} onMouseOver={e => e.target.style.color = 'var(--color-primary)'} onMouseOut={e => e.target.style.color = '#a1a1aa'}>Returns & Refunds</span></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h3 style={{ fontSize: '1.2rem', marginBottom: '1.5rem', color: '#fff' }}>Get in Touch</h3>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '1rem', color: '#a1a1aa' }}>
            <li style={{ display: 'flex', alignItems: 'flex-start', gap: '0.8rem' }}>
              <span style={{ fontSize: '1.2rem' }}>📍</span>
              <span>Magic Street 42, Toy City, 10001</span>
            </li>
            <li style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
              <span style={{ fontSize: '1.2rem' }}>📧</span>
              <span>hello@toyland.com</span>
            </li>
            <li style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
              <span style={{ fontSize: '1.2rem' }}>📞</span>
              <span>+91 91191 29609</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Copyright */}
      <div style={{ borderTop: '1px solid #27272a', paddingTop: '2rem', textAlign: 'center', color: '#71717a', fontSize: '0.9rem' }}>
        <p>&copy; {new Date().getFullYear()} Toyland. All rights reserved.</p>
        <p style={{ marginTop: '0.5rem' }}>Designed with ❤️ for kids everywhere.</p>
      </div>
    </footer>
  );
}
