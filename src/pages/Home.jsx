import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { toys } from './AllToys';

const featuredCategories = [
  { id: 'outdoor', name: 'Outdoor Toys', desc: 'Bicycles, water guns, and active play.', image: 'https://tablarasatoys.com/wp-content/uploads/2020/08/Screen-Shot-2020-12-11-at-12.56.23-PM.png', color: '#06d6a0' },
  { id: 'indoor', name: 'Indoor Toys', desc: 'Board games, puzzles, and building blocks.', image: 'https://tse2.mm.bing.net/th/id/OIP.DUO_Inv-BLqgW3fifUwmGQHaHa?r=0&w=1024&h=1024&rs=1&pid=ImgDetMain&o=7&rm=3', color: '#ef476f' },
  { id: 'educational', name: 'Educational Toys', desc: 'STEM toys and learning kits for young minds.', image: 'https://static.vecteezy.com/system/resources/previews/044/299/910/non_2x/happy-cute-cartoon-school-children-happy-kids-studying-and-learning-vector.jpg', color: '#118ab2' },
  { id: 'soft-toys', name: 'Soft Toys', desc: 'Teddy bears, plushies, and cute cuddly friends.', image: 'https://images.playpennies.com/media/imager/201910/54205-posts.facebook_lg.jpg', color: '#ffd166' },
  { id: 'action', name: 'Action & Vehicles', desc: 'RC cars, superheroes, and action figures.', image: 'https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?auto=format&fit=crop&w=400&q=80', color: '#ff7b00' },
  { id: 'arts', name: 'Arts & Crafts', desc: 'Playdough, painting, and DIY craft kits.', image: 'https://img.freepik.com/premium-vector/set-cartoon-toys-including-robot-dinosaur-car-cube-each-toy-has-smiling-face-is-drawn-bright-colorful-style_339976-36350.jpg?semt=ais_hybrid', color: '#9d4edd' },
];

export default function Home() {
  const [showAllCats, setShowAllCats] = useState(false);
  const [showAllTrending, setShowAllTrending] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { isLoggedIn } = useAuth();

  const handleAddToCart = (toy) => {
    if (!isLoggedIn) {
      navigate('/login');
    } else {
      addToCart(toy);
    }
  };

  const displayedCategories = showAllCats ? featuredCategories : featuredCategories.slice(0, 3);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/toys?search=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  return (
    <div style={{ paddingBottom: '4rem' }}>
      {/* Elegant Boutique Hero Section */}
      <section style={{
        minHeight: '85vh',
        display: 'flex',
        alignItems: 'center',
        paddingTop: '6rem',
        overflow: 'hidden',
        position: 'relative'
      }}>
        {/* Subtle Decorative Elements */}
        <div style={{ position: 'absolute', top: '20%', left: '10%', width: '100px', height: '100px', borderRadius: '50%', backgroundColor: 'var(--color-secondary)', opacity: 0.1, animation: 'float 6s ease-in-out infinite' }}></div>
        <div style={{ position: 'absolute', bottom: '15%', right: '15%', width: '150px', height: '150px', borderRadius: '50%', backgroundColor: 'var(--color-tertiary)', opacity: 0.1, animation: 'float 8s ease-in-out infinite reverse' }}></div>

        <div className="container" style={{ display: 'flex', alignItems: 'center', gap: '5rem', flexWrap: 'wrap-reverse', position: 'relative', zIndex: 1 }}>

          {/* Hero Content (Left) */}
          <div style={{ flex: '1 1 500px', padding: '1rem', animation: 'fadeIn 1s ease-out' }}>
            <span style={{ display: 'inline-block', padding: '0.5rem 1.5rem', backgroundColor: '#FDF0F0', color: 'var(--color-primary)', borderRadius: '50px', fontWeight: 'bold', marginBottom: '1.5rem', fontSize: '0.9rem', border: '1px solid rgba(242, 140, 140, 0.3)' }}>
              ✨ The Spring 2026 Collection
            </span>
            <h1 style={{ fontSize: '4.2rem', lineHeight: '1.1', marginBottom: '1.5rem', color: 'var(--color-text-dark)', fontWeight: '800' }}>
              Spark <span className="text-gradient">Imagination</span> With Every Play.
            </h1>
            <p style={{ fontSize: '1.2rem', color: 'var(--color-text-muted)', marginBottom: '3rem', maxWidth: '480px', fontWeight: '500', lineHeight: '1.8' }}>
              Discover a curated collection of premium, safe, and beautifully crafted educational toys designed for your child's endless joy.
            </p>

            <form style={{ display: 'flex', gap: '1rem', marginBottom: '3rem', maxWidth: '500px' }} onSubmit={handleSearch}>
              <input
                type="text"
                placeholder="Search for toys..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                style={{
                  flex: '1',
                  padding: '1.1rem 1.8rem',
                  borderRadius: '50px',
                  border: '1px solid #E5E5E5',
                  backgroundColor: '#ffffff',
                  fontSize: '1.05rem',
                  outline: 'none',
                  transition: 'border-color 0.2s',
                  fontFamily: 'var(--font-body)',
                  boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.02)'
                }}
                onFocus={e => e.target.style.borderColor = 'var(--color-tertiary)'}
                onBlur={e => e.target.style.borderColor = '#E5E5E5'}
              />
              <button type="submit" className="btn btn-primary" style={{ padding: '1.1rem 2.5rem', borderRadius: '50px' }}>
                Search
              </button>
            </form>

            {/* Elegant Age Navigation */}
            <div>
              <p style={{ fontWeight: '600', color: 'var(--color-text-muted)', marginBottom: '1rem', fontSize: '1rem', textTransform: 'uppercase', letterSpacing: '1px' }}>Shop By Age</p>
              <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                {['0-2 Yrs', '3-5 Yrs', '6-8 Yrs', '9+ Yrs'].map((age, i) => (
                  <Link to="/toys" key={age} style={{
                    padding: '0.6rem 1.2rem',
                    backgroundColor: '#ffffff',
                    color: 'var(--color-text-dark)',
                    borderRadius: '20px',
                    fontWeight: '600',
                    fontSize: '0.95rem',
                    textDecoration: 'none',
                    border: '1px solid #E5E5E5',
                    transition: 'all 0.2s ease',
                    boxShadow: 'var(--shadow-sm)'
                  }} onMouseOver={e => {e.currentTarget.style.borderColor = 'var(--color-primary)'; e.currentTarget.style.transform = 'translateY(-2px)';}} onMouseOut={e => {e.currentTarget.style.borderColor = '#E5E5E5'; e.currentTarget.style.transform = 'translateY(0)';}}>
                    {age}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Hero Image (Right) */}
          <div style={{ flex: '1 1 450px', display: 'flex', flexDirection: 'column', alignItems: 'center', animation: 'slideUp 1s ease-out' }}>
            <img
              src="https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?auto=format&fit=crop&w=800&q=80"
              alt="Happy children playing with toys"
              style={{
                width: '100%',
                maxWidth: '550px',
                height: 'auto',
                borderRadius: '32px',
                boxShadow: 'var(--shadow-md)',
                objectFit: 'cover',
                aspectRatio: '4/3'
              }}
            />
          </div>

        </div>
      </section>

      {/* Featured Categories */}
      <section className="container" style={{ marginTop: '4rem' }}>
        <h2 style={{ textAlign: 'center', fontSize: '2.5rem', color: 'var(--color-quaternary)', marginBottom: '3rem' }}>
          Explore by Category 🎨
        </h2>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem' }}>
          {displayedCategories.map(cat => (
            <Link to={`/toys?category=${cat.id}`} key={cat.id} className="glass" style={{
              padding: '2rem',
              textAlign: 'center',
              borderRadius: 'var(--border-radius-md)',
              transition: 'transform 0.3s',
              textDecoration: 'none'
            }} onMouseOver={e => e.currentTarget.style.transform = 'translateY(-10px)'} onMouseOut={e => e.currentTarget.style.transform = 'none'}>
              <img src={cat.image} alt={cat.name} style={{ width: '100%', height: '200px', objectFit: 'cover', borderRadius: 'var(--border-radius-sm)', marginBottom: '1rem' }} />
              <h3 style={{ color: cat.color }}>{cat.name}</h3>
              <p style={{ color: 'var(--color-text-dark)' }}>{cat.desc}</p>
            </Link>
          ))}
        </div>

        <div style={{ textAlign: 'center', marginTop: '3rem' }}>
          {!showAllCats ? (
            <button
              onClick={() => setShowAllCats(true)}
              style={{
                background: 'var(--color-primary)',
                color: '#fff',
                border: 'none',
                padding: '1rem 2rem',
                fontSize: '1.2rem',
                fontWeight: 'bold',
                borderRadius: '50px',
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.8rem',
                boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
                transition: 'transform 0.2s'
              }}
              onMouseOver={e => e.currentTarget.style.transform = 'scale(1.05)'}
              onMouseOut={e => e.currentTarget.style.transform = 'scale(1)'}
            >
              Show More Categories <span>⬇️</span>
            </button>
          ) : (
            <button
              onClick={() => setShowAllCats(false)}
              style={{
                background: 'var(--color-secondary)',
                color: '#fff',
                border: 'none',
                padding: '1rem 2rem',
                fontSize: '1.2rem',
                fontWeight: 'bold',
                borderRadius: '50px',
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.8rem',
                boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
                transition: 'transform 0.2s'
              }}
              onMouseOver={e => e.currentTarget.style.transform = 'scale(1.05)'}
              onMouseOut={e => e.currentTarget.style.transform = 'scale(1)'}
            >
              Show Less <span>⬆️</span>
            </button>
          )}
        </div>
      </section>

      {/* Trending Toys */}
      <section className="container" style={{ marginTop: '5rem' }}>
        <h2 style={{ textAlign: 'center', fontSize: '2.5rem', color: 'var(--color-primary)', marginBottom: '3rem' }}>
          Trending Right Now 🔥
        </h2>
        <div className="product-grid">
          {(showAllTrending ? toys : toys.slice(0, 8)).map((toy) => (
            <div key={toy.id} className="glass" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', transition: 'transform 0.3s, box-shadow 0.3s', backgroundColor: 'rgba(255,255,255,0.9)' }} onMouseOver={e => { e.currentTarget.style.transform = 'translateY(-8px)'; e.currentTarget.style.boxShadow = 'var(--shadow-lg)'; }} onMouseOut={e => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = 'var(--shadow-sm)'; }}>
              <div style={{ width: '100%', height: '180px', marginBottom: '1rem', overflow: 'hidden', borderRadius: '15px', backgroundColor: '#f8fafc', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <img src={toy.image} alt={toy.name} style={{ width: '100%', height: '100%', objectFit: 'contain', padding: '1rem', transition: 'transform 0.3s' }} onMouseOver={e => e.target.style.transform = 'scale(1.1)'} onMouseOut={e => e.target.style.transform = 'scale(1)'} />
              </div>
              
              <h3 style={{ margin: '0 0 0.5rem 0', fontSize: '1.2rem', color: '#0f172a', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{toy.name}</h3>
              
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginTop: 'auto', marginBottom: '1.2rem' }}>
                <span style={{ color: 'var(--color-primary)', fontWeight: '900', fontSize: '1.5rem' }}>₹{toy.price.toFixed(2)}</span>
              </div>
              
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                <button onClick={() => handleAddToCart(toy)} className="btn btn-primary" style={{ flex: 1, padding: '0.6rem', fontSize: '1rem', borderRadius: '50px' }}>🛒 Add</button>
                <Link to={`/product/${toy.id}`} className="btn btn-secondary" style={{ flex: 1, padding: '0.6rem', fontSize: '1rem', textAlign: 'center', borderRadius: '50px' }}>View</Link>
              </div>
            </div>
          ))}
        </div>

        <div style={{ textAlign: 'center', marginTop: '3rem' }}>
          {!showAllTrending ? (
            <button
              onClick={() => setShowAllTrending(true)}
              style={{
                background: 'var(--color-primary)',
                color: '#fff',
                border: 'none',
                padding: '1rem 2rem',
                fontSize: '1.2rem',
                fontWeight: 'bold',
                borderRadius: '50px',
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.8rem',
                boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
                transition: 'transform 0.2s'
              }}
              onMouseOver={e => e.currentTarget.style.transform = 'scale(1.05)'}
              onMouseOut={e => e.currentTarget.style.transform = 'scale(1)'}
            >
              Show More Toys <span>⬇️</span>
            </button>
          ) : (
            <button
              onClick={() => setShowAllTrending(false)}
              style={{
                background: 'var(--color-secondary)',
                color: '#fff',
                border: 'none',
                padding: '1rem 2rem',
                fontSize: '1.2rem',
                fontWeight: 'bold',
                borderRadius: '50px',
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.8rem',
                boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
                transition: 'transform 0.2s'
              }}
              onMouseOver={e => e.currentTarget.style.transform = 'scale(1.05)'}
              onMouseOut={e => e.currentTarget.style.transform = 'scale(1)'}
            >
              Show Less <span>⬆️</span>
            </button>
          )}
        </div>
      </section>



    </div >
  );
}