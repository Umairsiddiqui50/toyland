import React from 'react';

export default function Contact() {
  return (
    <div className="container" style={{ paddingTop: '4rem', paddingBottom: '4rem', maxWidth: '800px' }}>
      <h1 style={{ textAlign: 'center', color: 'var(--color-tertiary)', fontSize: '3rem', marginBottom: '1rem' }}>Contact Us 📞</h1>
      <p style={{ textAlign: 'center', fontSize: '1.2rem', marginBottom: '3rem' }}>Have a question? We'd love to hear from you!</p>
      
      <div className="glass" style={{ padding: '3rem', borderRadius: 'var(--border-radius-lg)', display: 'flex', flexDirection: 'column', gap: '2rem' }}>
        
        <div style={{ display: 'flex', gap: '2rem', justifyContent: 'center', marginBottom: '1rem' }}>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '3rem', marginBottom: '0.5rem' }}>📧</div>
            <div style={{ fontWeight: 'bold' }}>Email</div>
            <div>hello@toyland.com</div>
          </div>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '3rem', marginBottom: '0.5rem' }}>📍</div>
            <div style={{ fontWeight: 'bold' }}>Location</div>
            <div>Magic Street 42, Toy City</div>
          </div>
        </div>

        <form onSubmit={e => e.preventDefault()} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>Your Name</label>
            <input type="text" placeholder="Wonder Kid" style={{ width: '100%', padding: '1rem', borderRadius: 'var(--border-radius-sm)', border: '2px solid #e2e8f0', fontSize: '1rem' }} />
          </div>
          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>Your Email</label>
            <input type="email" placeholder="kid@wonder.com" style={{ width: '100%', padding: '1rem', borderRadius: 'var(--border-radius-sm)', border: '2px solid #e2e8f0', fontSize: '1rem' }} />
          </div>
          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>Message</label>
            <textarea placeholder="Write your magical message here..." rows="5" style={{ width: '100%', padding: '1rem', borderRadius: 'var(--border-radius-sm)', border: '2px solid #e2e8f0', fontSize: '1rem', resize: 'vertical' }}></textarea>
          </div>
          <button className="btn btn-secondary" style={{ fontSize: '1.2rem', padding: '1rem', alignSelf: 'center', minWidth: '200px' }}>
            Send Message 🚀
          </button>
        </form>
      </div>
    </div>
  );
}