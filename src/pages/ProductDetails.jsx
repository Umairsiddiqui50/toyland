import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { toys } from './AllToys';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

export default function ProductDetails() {
  const { id } = useParams();
  const [quantity, setQuantity] = useState(1);
  const { addToCart } = useCart();
  const { isLoggedIn } = useAuth();
  const navigate = useNavigate();

  const handleAddToCart = () => {
    if (!isLoggedIn) {
      navigate('/login');
    } else {
      addToCart(toy, quantity);
    }
  };

  // Find the real toy data based on the ID in the URL
  const toy = toys.find(t => t.id === parseInt(id));

  // If toy not found (e.g. invalid ID)
  if (!toy) {
    return (
      <div className="container" style={{ paddingTop: '8rem', paddingBottom: '8rem', textAlign: 'center' }}>
        <h1 style={{ color: 'var(--color-primary)', fontSize: '3rem' }}>Toy Not Found 😢</h1>
        <p style={{ fontSize: '1.2rem', marginTop: '1rem' }}>We couldn't find the toy you were looking for.</p>
        <Link to="/toys" className="btn btn-secondary" style={{ marginTop: '2rem', display: 'inline-block' }}>Go Back to All Toys</Link>
      </div>
    );
  }

  return (
    <div style={{ paddingBottom: '4rem', background: 'linear-gradient(to bottom, #f8fafc, #ffffff)' }}>
      {/* Decorative Top Banner */}
      <div style={{ backgroundColor: 'var(--color-primary)', height: '150px', width: '100%', position: 'absolute', top: 0, left: 0, zIndex: -1, borderBottomLeftRadius: '50px', borderBottomRightRadius: '50px' }}></div>
      
      <div className="container" style={{ paddingTop: '6rem' }}>
        <button onClick={() => navigate(-1)} style={{ background: 'white', border: '1px solid #e2e8f0', fontSize: '1.2rem', cursor: 'pointer', marginBottom: '1.5rem', color: 'var(--color-text-dark)', fontWeight: 'bold', display: 'inline-flex', alignItems: 'center', gap: '0.5rem', padding: '0.5rem 1rem', borderRadius: '50px', boxShadow: 'var(--shadow-sm)', transition: 'all 0.3s' }} onMouseOver={e => { e.currentTarget.style.transform='translateX(-5px)'; e.currentTarget.style.boxShadow='var(--shadow-md)'; }} onMouseOut={e => { e.currentTarget.style.transform='none'; e.currentTarget.style.boxShadow='var(--shadow-sm)'; }}>
          ⬅️ Go Back
        </button>

        <div className="glass" style={{ display: 'flex', flexWrap: 'wrap', gap: '4rem', padding: '4rem', borderRadius: '30px', backgroundColor: 'rgba(255, 255, 255, 0.95)', border: '2px solid rgba(255,255,255,0.5)' }}>

          {/* Left Side: Image with premium display */}
          <div style={{ flex: '1 1 350px', backgroundColor: '#fff', borderRadius: '25px', display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '450px', overflow: 'hidden', border: '1px solid #f1f5f9', boxShadow: 'inset 0 0 50px rgba(0,0,0,0.02)', position: 'relative' }}>
            {/* Soft backdrop circle */}
            <div style={{ position: 'absolute', width: '300px', height: '300px', backgroundColor: 'var(--color-primary)', opacity: '0.05', borderRadius: '50%', zIndex: 0 }}></div>
            <img src={toy.image} alt={toy.name} style={{ width: '100%', height: '100%', objectFit: 'contain', padding: '2rem', zIndex: 1, transition: 'transform 0.4s' }} onMouseOver={e => e.target.style.transform = 'scale(1.15)'} onMouseOut={e => e.target.style.transform = 'scale(1)'} />
          </div>

          {/* Right Side: Details */}
          <div style={{ flex: '1 1 350px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            <h1 style={{ fontSize: '3.5rem', color: '#0f172a', marginBottom: '1rem', lineHeight: '1.1' }}>{toy.name}</h1>
            
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
              <div style={{ fontSize: '1.2rem', color: '#f59e0b', fontWeight: 'bold' }}>{toy.rating}</div>
              <span style={{ color: '#cbd5e1' }}>|</span>
              <div style={{ color: '#10b981', fontWeight: 'bold' }}>✓ In Stock</div>
            </div>

            <div style={{ fontSize: '3rem', fontWeight: '900', color: 'var(--color-primary)', marginBottom: '1.5rem', textShadow: '2px 2px 4px rgba(0,0,0,0.05)' }}>₹{toy.price.toFixed(2)}</div>

            <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem', flexWrap: 'wrap' }}>
              <span style={{ padding: '0.5rem 1.5rem', backgroundColor: '#f1f5f9', color: '#475569', borderRadius: '50px', fontWeight: 'bold', textTransform: 'capitalize', border: '1px solid #e2e8f0' }}>📦 {toy.category}</span>
              <span style={{ padding: '0.5rem 1.5rem', backgroundColor: '#fef3c7', color: '#92400e', borderRadius: '50px', fontWeight: 'bold', border: '1px solid #fde68a' }}>🎂 Age: {toy.age}</span>
            </div>

            <p style={{ fontSize: '1.2rem', lineHeight: '1.8', marginBottom: '1.5rem', color: 'var(--color-text-muted)' }}>
              Get ready for endless fun with the <strong>{toy.name}</strong>! Specially designed for growing minds, this premium toy sparks imagination, creativity, and provides hours of safe entertainment for your little ones.
            </p>
            
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', padding: '1rem', backgroundColor: '#f0fdf4', borderRadius: '15px', color: '#166534', fontWeight: 'bold', marginBottom: '2.5rem', border: '1px solid #bbf7d0' }}>
              🚚 <span>{toy.delivery}</span>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', marginBottom: '2.5rem' }}>
              <label style={{ fontSize: '1.2rem', fontWeight: 'bold', color: '#334155' }}>Quantity:</label>
              <div style={{ display: 'flex', alignItems: 'center', backgroundColor: '#fff', borderRadius: '50px', overflow: 'hidden', border: '2px solid #e2e8f0', boxShadow: 'var(--shadow-sm)' }}>
                <button onClick={() => setQuantity(Math.max(1, quantity - 1))} style={{ padding: '0.5rem 1.5rem', border: 'none', background: '#f8fafc', fontSize: '1.5rem', cursor: 'pointer', transition: 'background 0.2s' }} onMouseOver={e => e.target.style.background = '#e2e8f0'} onMouseOut={e => e.target.style.background = '#f8fafc'}>-</button>
                <span style={{ padding: '0.5rem 1.5rem', fontSize: '1.2rem', fontWeight: 'bold', color: '#0f172a' }}>{quantity}</span>
                <button onClick={() => setQuantity(quantity + 1)} style={{ padding: '0.5rem 1.5rem', border: 'none', background: '#f8fafc', fontSize: '1.5rem', cursor: 'pointer', transition: 'background 0.2s' }} onMouseOver={e => e.target.style.background = '#e2e8f0'} onMouseOut={e => e.target.style.background = '#f8fafc'}>+</button>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '1rem' }}>
              <button onClick={handleAddToCart} className="btn btn-primary" style={{ flex: 1, textAlign: 'center', fontSize: '1.3rem', padding: '1.2rem', borderRadius: '50px', border: 'none', cursor: 'pointer', width: '100%', boxShadow: '0 10px 25px -5px rgba(255, 107, 107, 0.4)', transition: 'transform 0.3s, box-shadow 0.3s' }} onMouseOver={e => { e.currentTarget.style.transform = 'translateY(-3px)'; e.currentTarget.style.boxShadow = '0 20px 25px -5px rgba(255, 107, 107, 0.5)'; }} onMouseOut={e => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = '0 10px 25px -5px rgba(255, 107, 107, 0.4)'; }}>
                Add to Cart 🛒
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}