import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showThanks, setShowThanks] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    if (email) {
      login(email);
      setShowThanks(true);
      
      // Wait for 1.5 seconds to show the thanks message before redirecting
      setTimeout(() => {
        navigate(-1);
      }, 1500);
    }
  };

  return (
    <div className="container" style={{ paddingTop: '6rem', paddingBottom: '4rem', display: 'flex', flexDirection: 'column', alignItems: 'center', minHeight: '70vh' }}>
      <div style={{ width: '100%', maxWidth: '400px', display: 'flex', justifyContent: 'flex-start', marginBottom: '1rem' }}>
        <button onClick={() => navigate(-1)} style={{ background: 'none', border: 'none', fontSize: '1.2rem', cursor: 'pointer', color: 'var(--color-text-dark)', fontWeight: 'bold', display: 'inline-flex', alignItems: 'center', gap: '0.5rem', transition: 'transform 0.2s' }} onMouseOver={e => e.currentTarget.style.transform='translateX(-5px)'} onMouseOut={e => e.currentTarget.style.transform='none'}>
          ⬅️ Back
        </button>
      </div>
      <div className="glass" style={{ padding: '3rem', borderRadius: 'var(--border-radius-lg)', width: '100%', maxWidth: '400px', textAlign: 'center', position: 'relative' }}>
        
        {showThanks && (
          <div style={{
            position: 'absolute',
            top: 0, left: 0, right: 0, bottom: 0,
            backgroundColor: 'rgba(255, 255, 255, 0.95)',
            borderRadius: 'var(--border-radius-lg)',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            zIndex: 10,
            animation: 'slideUp 0.3s ease-out'
          }}>
            <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>🎉</div>
            <h2 style={{ color: '#06d6a0', marginBottom: '1rem' }}>Thank You!</h2>
            <p style={{ fontSize: '1.1rem', color: 'var(--color-text-dark)' }}>
              Successfully logged in.
            </p>
          </div>
        )}

        <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>👋</div>
        <h1 style={{ color: 'var(--color-primary)', fontSize: '2.5rem', marginBottom: '0.5rem' }}>Welcome Back!</h1>
        <p style={{ marginBottom: '2rem', color: 'var(--color-text-light)' }}>Log in to access your wishlist and orders.</p>

        <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', textAlign: 'left' }}>
          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>Email Address</label>
            <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="parent@example.com" style={{ width: '100%', padding: '1rem', borderRadius: 'var(--border-radius-sm)', border: '2px solid #e2e8f0', fontSize: '1rem' }} />
          </div>
          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>Password</label>
            <input type="password" required value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" style={{ width: '100%', padding: '1rem', borderRadius: 'var(--border-radius-sm)', border: '2px solid #e2e8f0', fontSize: '1rem' }} />
          </div>

          <button type="submit" className="btn btn-primary" style={{ width: '100%', fontSize: '1.2rem', padding: '1rem', marginTop: '1rem' }}>
            Login 🚀
          </button>
        </form>

        <div style={{ marginTop: '2rem', fontSize: '0.9rem' }}>
          Don't have an account? <a href="#" style={{ color: 'var(--color-secondary)', fontWeight: 'bold' }}>Sign up here</a>
        </div>
      </div>
    </div>
  );
}