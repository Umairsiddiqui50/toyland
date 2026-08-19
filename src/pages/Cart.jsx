import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function Cart() {
  const { cartItems, removeFromCart, updateQuantity, getCartTotal } = useCart();
  const subtotal = getCartTotal();
  const navigate = useNavigate();

  const handleWhatsAppOrder = () => {
    // Owner's mobile number
    const phoneNumber = '919119129609';
    
    let message = `Hello Toyland! Mujhe yeh items order karne hain:\n\n`;
    cartItems.forEach(item => {
      message += `${item.quantity}x ${item.name} - ₹${(item.price * item.quantity).toFixed(2)}\n`;
    });
    message += `\nTotal Bill: ₹${subtotal.toFixed(2)}\n\nKripya order confirm karein.`;
    
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <div style={{ paddingBottom: '4rem', minHeight: '80vh', backgroundColor: '#f8fafc' }}>
      
      {/* Premium Banner */}
      <div style={{ backgroundColor: 'var(--color-primary)', color: 'white', padding: '6rem 2rem 3rem 2rem', textAlign: 'center', borderBottomLeftRadius: '50px', borderBottomRightRadius: '50px', marginBottom: '3rem', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', width: '200px', height: '200px', backgroundColor: 'rgba(255,255,255,0.1)', borderRadius: '50%', top: '-50px', right: '-50px' }}></div>
        
        <button onClick={() => navigate(-1)} style={{ position: 'absolute', top: '6rem', left: '2rem', background: 'rgba(255,255,255,0.2)', border: 'none', fontSize: '1rem', cursor: 'pointer', padding: '0.5rem 1rem', borderRadius: '50px', color: 'white', fontWeight: 'bold', display: 'inline-flex', alignItems: 'center', gap: '0.5rem', backdropFilter: 'blur(5px)', transition: 'background 0.2s' }} onMouseOver={e => e.currentTarget.style.background='rgba(255,255,255,0.3)'} onMouseOut={e => e.currentTarget.style.background='rgba(255,255,255,0.2)'}>
          ⬅️ Continue Shopping
        </button>

        <h1 style={{ fontSize: '3.5rem', marginBottom: '0.5rem', position: 'relative', zIndex: 1 }}>Your Magic Cart 🛒</h1>
        <p style={{ fontSize: '1.2rem', opacity: 0.9, position: 'relative', zIndex: 1 }}>You are just one step away from bringing smiles home!</p>
      </div>

      <div className="container">
        {cartItems.length > 0 ? (
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '3rem' }}>
            {/* Cart Items List */}
            <div style={{ flex: '2 1 500px', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              {cartItems.map(item => (
                <div key={item.id} className="glass" style={{ display: 'flex', alignItems: 'center', padding: '1.5rem', borderRadius: '25px', gap: '1.5rem', transition: 'transform 0.3s, box-shadow 0.3s', backgroundColor: 'rgba(255,255,255,0.9)' }} onMouseOver={e => { e.currentTarget.style.transform='translateY(-5px)'; e.currentTarget.style.boxShadow='var(--shadow-md)'; }} onMouseOut={e => { e.currentTarget.style.transform='none'; e.currentTarget.style.boxShadow='var(--shadow-sm)'; }}>
                  <div style={{ width: '100px', height: '100px', backgroundColor: '#fff', borderRadius: '15px', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden', border: '1px solid #f1f5f9' }}>
                    <img src={item.image} alt={item.name} style={{ width: '100%', height: '100%', objectFit: 'contain', padding: '0.5rem' }} />
                  </div>
                  <div style={{ flex: 1 }}>
                    <h3 style={{ fontSize: '1.3rem', marginBottom: '0.8rem', color: '#0f172a' }}>{item.name}</h3>
                    <div style={{ display: 'inline-flex', alignItems: 'center', gap: '1rem', backgroundColor: '#f1f5f9', padding: '0.4rem 0.8rem', borderRadius: '50px', border: '1px solid #e2e8f0' }}>
                      <button onClick={() => updateQuantity(item.id, item.quantity - 1)} style={{ background: '#fff', border: 'none', borderRadius: '50%', width: '30px', height: '30px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', fontSize: '1.2rem', fontWeight: 'bold', color: '#475569', boxShadow: '0 2px 4px rgba(0,0,0,0.05)' }}>-</button>
                      <span style={{ color: '#0f1111', fontWeight: '900', fontSize: '1.1rem', minWidth: '20px', textAlign: 'center' }}>{item.quantity}</span>
                      <button onClick={() => updateQuantity(item.id, item.quantity + 1)} style={{ background: '#fff', border: 'none', borderRadius: '50%', width: '30px', height: '30px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', fontSize: '1.2rem', fontWeight: 'bold', color: '#475569', boxShadow: '0 2px 4px rgba(0,0,0,0.05)' }}>+</button>
                    </div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontSize: '1.5rem', fontWeight: '900', color: 'var(--color-primary)', marginBottom: '0.5rem' }}>
                      ₹{(item.price * item.quantity).toFixed(2)}
                    </div>
                    <button onClick={() => removeFromCart(item.id)} style={{ background: 'none', border: 'none', color: '#ef4444', fontSize: '0.9rem', cursor: 'pointer', fontWeight: 'bold', textDecoration: 'underline' }}>Remove</button>
                  </div>
                </div>
              ))}
            </div>

            {/* Cart Summary */}
            <div className="glass" style={{ flex: '1 1 300px', padding: '2.5rem', borderRadius: '30px', alignSelf: 'flex-start', backgroundColor: '#fff', border: '2px solid rgba(241, 245, 249, 1)' }}>
              <h2 style={{ fontSize: '1.8rem', marginBottom: '2rem', borderBottom: '2px dashed #e2e8f0', paddingBottom: '1rem', color: '#0f172a' }}>Order Summary</h2>
              
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.2rem', fontSize: '1.2rem', color: '#475569' }}>
                <span>Subtotal</span>
                <span style={{ fontWeight: 'bold', color: '#0f172a' }}>₹{subtotal.toFixed(2)}</span>
              </div>
              
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.2rem', fontSize: '1.2rem', color: '#475569' }}>
                <span>Tax (GST)</span>
                <span style={{ fontWeight: 'bold', color: '#0f172a' }}>Included</span>
              </div>
              
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem', fontSize: '1.2rem', color: '#475569' }}>
                <span>Shipping</span>
                <span style={{ color: '#10b981', fontWeight: 'bold', backgroundColor: '#d1fae5', padding: '0.2rem 0.8rem', borderRadius: '50px', fontSize: '1rem' }}>FREE</span>
              </div>
              
              <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '2rem', paddingTop: '1.5rem', borderTop: '2px solid #e2e8f0', fontSize: '1.8rem', fontWeight: '900', color: 'var(--color-primary)' }}>
                <span>Total</span>
                <span>₹{subtotal.toFixed(2)}</span>
              </div>
              
              <button 
                onClick={handleWhatsAppOrder} 
                className="whatsapp-pulse"
                style={{ 
                  width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.8rem',
                  marginTop: '2.5rem', fontSize: '1.3rem', padding: '1.2rem', 
                  backgroundColor: '#25D366', color: 'white', border: 'none', 
                  borderRadius: '50px', fontWeight: 'bold', cursor: 'pointer', 
                  boxShadow: '0 10px 25px -5px rgba(37, 211, 102, 0.4)',
                  transition: 'transform 0.3s'
                }} 
                onMouseOver={e => e.currentTarget.style.transform='scale(1.05) translateY(-3px)'} 
                onMouseOut={e => e.currentTarget.style.transform='none'}
              >
                Order via WhatsApp 💬
              </button>
              <p style={{ textAlign: 'center', fontSize: '0.9rem', color: '#64748b', marginTop: '1rem' }}>You will be redirected to WhatsApp to confirm.</p>
            </div>
          </div>
        ) : (
          <div className="glass" style={{ textAlign: 'center', padding: '5rem 2rem', borderRadius: '30px', maxWidth: '600px', margin: '0 auto', backgroundColor: '#fff' }}>
            <div style={{ fontSize: '6rem', marginBottom: '1.5rem', animation: 'float 3s ease-in-out infinite' }}>🧸</div>
            <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem', color: 'var(--color-text-dark)' }}>Your cart is empty!</h2>
            <p style={{ fontSize: '1.2rem', marginBottom: '2.5rem', color: '#64748b' }}>Looks like you haven't added any magic to your cart yet.</p>
            <Link to="/toys" className="btn btn-primary" style={{ fontSize: '1.3rem', padding: '1.2rem 3rem', borderRadius: '50px' }}>Start Shopping Now</Link>
          </div>
        )}
      </div>
    </div>
  );
}