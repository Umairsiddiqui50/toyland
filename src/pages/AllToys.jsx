import React from 'react';
import { Link, useSearchParams, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

export const toys = [
  // Disney Princess Toys (8)
  { id: 1, name: 'Cinderella Classic Doll', price: 49.99, image: 'https://images.playpennies.com/media/imager/201910/54205-posts.facebook_lg.jpg', rating: '⭐⭐⭐⭐⭐ (124)', delivery: 'Get it by Tomorrow', category: 'soft-toys', age: '0-2 Years' },
  { id: 2, name: 'Ariel Mermaid Figure', price: 25.50, image: 'https://images.playpennies.com/media/imager/201910/54205-posts.facebook_lg.jpg', rating: '⭐⭐⭐⭐ (89)', delivery: 'FREE Delivery by Amazon', category: 'soft-toys', age: '3-5 Years' },
  { id: 3, name: 'Belle Castle Playset', price: 65.00, image: 'https://images.playpennies.com/media/imager/201910/54205-posts.facebook_lg.jpg', rating: '⭐⭐⭐⭐⭐ (210)', delivery: 'Get it by Wednesday', category: 'soft-toys', age: '6-8 Years' },
  { id: 4, name: 'Snow White Plush', price: 29.99, image: 'https://images.playpennies.com/media/imager/201910/54205-posts.facebook_lg.jpg', rating: '⭐⭐⭐⭐ (45)', delivery: 'FREE Delivery', category: 'soft-toys', age: '9+ Years' },
  { id: 5, name: 'Jasmine Magic Carpet', price: 19.99, image: 'https://images.playpennies.com/media/imager/201910/54205-posts.facebook_lg.jpg', rating: '⭐⭐⭐⭐⭐ (312)', delivery: 'Get it by Tomorrow', category: 'soft-toys', age: '0-2 Years' },
  { id: 6, name: 'Rapunzel Styling Head', price: 34.99, image: 'https://images.playpennies.com/media/imager/201910/54205-posts.facebook_lg.jpg', rating: '⭐⭐⭐⭐ (67)', delivery: 'FREE Delivery', category: 'soft-toys', age: '3-5 Years' },
  { id: 7, name: 'Moana Adventure Set', price: 89.99, image: 'https://images.playpennies.com/media/imager/201910/54205-posts.facebook_lg.jpg', rating: '⭐⭐⭐⭐⭐ (150)', delivery: 'Get it by Tuesday', category: 'soft-toys', age: '6-8 Years' },
  { id: 8, name: 'Elsa Ice Castle Toy', price: 15.99, image: 'https://images.playpennies.com/media/imager/201910/54205-posts.facebook_lg.jpg', rating: '⭐⭐⭐⭐ (32)', delivery: 'FREE Delivery', category: 'soft-toys', age: '9+ Years' },

  // Outdoor Toys (8)
  { id: 9, name: 'Super Water Gun', price: 12.50, image: 'https://tablarasatoys.com/wp-content/uploads/2020/08/Screen-Shot-2020-12-11-at-12.56.23-PM.png', rating: '⭐⭐⭐⭐ (42)', delivery: 'FREE Delivery', category: 'outdoor', age: '0-2 Years' },
  { id: 10, name: 'Kids Action Bicycle', price: 120.00, image: 'https://tse2.mm.bing.net/th/id/OIP.DUO_Inv-BLqgW3fifUwmGQHaHa?r=0&w=1024&h=1024&rs=1&pid=ImgDetMain&o=7&rm=3', rating: '⭐⭐⭐⭐⭐ (210)', delivery: 'Get it by Tomorrow', category: 'outdoor', age: '3-5 Years' },
  { id: 11, name: 'Adventure Play Tent', price: 45.99, image: 'https://static.vecteezy.com/system/resources/previews/044/299/910/non_2x/happy-cute-cartoon-school-children-happy-kids-studying-and-learning-vector.jpg', rating: '⭐⭐⭐⭐ (88)', delivery: 'FREE Delivery', category: 'outdoor', age: '6-8 Years' },
  { id: 12, name: 'Colorful Kite', price: 9.99, image: 'https://img.freepik.com/premium-vector/set-cartoon-toys-including-robot-dinosaur-car-cube-each-toy-has-smiling-face-is-drawn-bright-colorful-style_339976-36350.jpg?semt=ais_hybrid', rating: '⭐⭐⭐⭐⭐ (400)', delivery: 'Get it by Wednesday', category: 'outdoor', age: '9+ Years' },
  { id: 13, name: 'Jump Rope Set', price: 5.99, image: 'https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?auto=format&fit=crop&w=400&q=80', rating: '⭐⭐⭐⭐ (55)', delivery: 'FREE Delivery', category: 'outdoor', age: '0-2 Years' },
  { id: 14, name: 'Kids Soccer Ball', price: 14.50, image: '/outdoor.jpg', rating: '⭐⭐⭐⭐⭐ (120)', delivery: 'Get it by Friday', category: 'outdoor', age: '3-5 Years' },
  { id: 15, name: 'Flying Frisbee', price: 7.99, image: '/indoor.jpg', rating: '⭐⭐⭐⭐ (89)', delivery: 'FREE Delivery', category: 'outdoor', age: '6-8 Years' },
  { id: 16, name: 'Roller Skates', price: 35.00, image: '/educational.jpg', rating: '⭐⭐⭐⭐⭐ (310)', delivery: 'Get it by Tomorrow', category: 'outdoor', age: '9+ Years' },

  // Indoor Toys (8)
  { id: 17, name: '500pc Building Blocks', price: 29.99, image: 'https://tablarasatoys.com/wp-content/uploads/2020/08/Screen-Shot-2020-12-11-at-12.56.23-PM.png', rating: '⭐⭐⭐⭐ (90)', delivery: 'FREE Delivery', category: 'indoor', age: '0-2 Years' },
  { id: 18, name: 'Family Board Game', price: 19.50, image: 'https://tse2.mm.bing.net/th/id/OIP.DUO_Inv-BLqgW3fifUwmGQHaHa?r=0&w=1024&h=1024&rs=1&pid=ImgDetMain&o=7&rm=3', rating: '⭐⭐⭐⭐⭐ (310)', delivery: 'Get it by Tomorrow', category: 'indoor', age: '3-5 Years' },
  { id: 19, name: 'Toy Kitchen Set', price: 85.00, image: 'https://static.vecteezy.com/system/resources/previews/044/299/910/non_2x/happy-cute-cartoon-school-children-happy-kids-studying-and-learning-vector.jpg', rating: '⭐⭐⭐⭐ (45)', delivery: 'FREE Delivery', category: 'indoor', age: '6-8 Years' },
  { id: 20, name: 'Electric Race Track', price: 55.99, image: 'https://img.freepik.com/premium-vector/set-cartoon-toys-including-robot-dinosaur-car-cube-each-toy-has-smiling-face-is-drawn-bright-colorful-style_339976-36350.jpg?semt=ais_hybrid', rating: '⭐⭐⭐⭐⭐ (120)', delivery: 'Get it by Friday', category: 'indoor', age: '9+ Years' },
  { id: 21, name: 'Jigsaw Puzzle 1000pc', price: 15.00, image: 'https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?auto=format&fit=crop&w=400&q=80', rating: '⭐⭐⭐⭐ (88)', delivery: 'FREE Delivery', category: 'indoor', age: '0-2 Years' },
  { id: 22, name: 'Dollhouse Mansion', price: 95.00, image: '/outdoor.jpg', rating: '⭐⭐⭐⭐⭐ (150)', delivery: 'Get it by Monday', category: 'indoor', age: '3-5 Years' },
  { id: 23, name: 'Wooden Train Set', price: 30.00, image: '/indoor.jpg', rating: '⭐⭐⭐⭐ (77)', delivery: 'FREE Delivery', category: 'indoor', age: '6-8 Years' },
  { id: 24, name: 'Kids Music Keyboard', price: 40.50, image: '/educational.jpg', rating: '⭐⭐⭐⭐⭐ (230)', delivery: 'Get it by Tomorrow', category: 'indoor', age: '9+ Years' },

  // Educational Toys (8)
  { id: 25, name: 'Chemistry Lab Kit', price: 39.99, image: 'https://tablarasatoys.com/wp-content/uploads/2020/08/Screen-Shot-2020-12-11-at-12.56.23-PM.png', rating: '⭐⭐⭐⭐ (110)', delivery: 'FREE Delivery', category: 'educational', age: '0-2 Years' },
  { id: 26, name: 'Math Learning Abacus', price: 14.50, image: 'https://tse2.mm.bing.net/th/id/OIP.DUO_Inv-BLqgW3fifUwmGQHaHa?r=0&w=1024&h=1024&rs=1&pid=ImgDetMain&o=7&rm=3', rating: '⭐⭐⭐⭐⭐ (450)', delivery: 'Get it by Tomorrow', category: 'educational', age: '3-5 Years' },
  { id: 27, name: 'Kids Microscope Set', price: 49.99, image: 'https://static.vecteezy.com/system/resources/previews/044/299/910/non_2x/happy-cute-cartoon-school-children-happy-kids-studying-and-learning-vector.jpg', rating: '⭐⭐⭐⭐ (70)', delivery: 'FREE Delivery', category: 'educational', age: '6-8 Years' },
  { id: 28, name: 'Solar System Model', price: 25.00, image: 'https://img.freepik.com/premium-vector/set-cartoon-toys-including-robot-dinosaur-car-cube-each-toy-has-smiling-face-is-drawn-bright-colorful-style_339976-36350.jpg?semt=ais_hybrid', rating: '⭐⭐⭐⭐⭐ (95)', delivery: 'Get it by Thursday', category: 'educational', age: '9+ Years' },
  { id: 29, name: 'Telescope for Kids', price: 55.00, image: 'https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?auto=format&fit=crop&w=400&q=80', rating: '⭐⭐⭐⭐ (82)', delivery: 'FREE Delivery', category: 'educational', age: '0-2 Years' },
  { id: 30, name: 'Spelling Word Game', price: 12.99, image: '/outdoor.jpg', rating: '⭐⭐⭐⭐⭐ (210)', delivery: 'Get it by Friday', category: 'educational', age: '3-5 Years' },
  { id: 31, name: 'Math Counting Blocks', price: 18.50, image: '/indoor.jpg', rating: '⭐⭐⭐⭐ (140)', delivery: 'FREE Delivery', category: 'educational', age: '6-8 Years' },
  { id: 32, name: 'Interactive Globe', price: 35.99, image: '/educational.jpg', rating: '⭐⭐⭐⭐⭐ (310)', delivery: 'Get it by Tomorrow', category: 'educational', age: '9+ Years' },

  // Action & Vehicles (8)
  { id: 33, name: 'Super Speed RC Car', price: 49.99, image: 'https://tablarasatoys.com/wp-content/uploads/2020/08/Screen-Shot-2020-12-11-at-12.56.23-PM.png', rating: '⭐⭐⭐⭐⭐ (312)', delivery: 'Get it by Tomorrow', category: 'action', age: '0-2 Years' },
  { id: 34, name: 'Dinosaur Action Figure', price: 19.99, image: 'https://tse2.mm.bing.net/th/id/OIP.DUO_Inv-BLqgW3fifUwmGQHaHa?r=0&w=1024&h=1024&rs=1&pid=ImgDetMain&o=7&rm=3', rating: '⭐⭐⭐⭐ (112)', delivery: 'FREE Delivery', category: 'action', age: '3-5 Years' },
  { id: 35, name: 'Superhero Figurine', price: 15.50, image: 'https://static.vecteezy.com/system/resources/previews/044/299/910/non_2x/happy-cute-cartoon-school-children-happy-kids-studying-and-learning-vector.jpg', rating: '⭐⭐⭐⭐ (88)', delivery: 'FREE Delivery', category: 'action', age: '6-8 Years' },
  { id: 36, name: 'Toy Monster Truck', price: 24.99, image: 'https://img.freepik.com/premium-vector/set-cartoon-toys-including-robot-dinosaur-car-cube-each-toy-has-smiling-face-is-drawn-bright-colorful-style_339976-36350.jpg?semt=ais_hybrid', rating: '⭐⭐⭐⭐⭐ (200)', delivery: 'Get it by Wednesday', category: 'action', age: '9+ Years' },
  { id: 37, name: 'Robot Transformer', price: 34.00, image: 'https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?auto=format&fit=crop&w=400&q=80', rating: '⭐⭐⭐⭐ (90)', delivery: 'FREE Delivery', category: 'action', age: '0-2 Years' },
  { id: 38, name: 'Remote Control Drone', price: 65.00, image: '/outdoor.jpg', rating: '⭐⭐⭐⭐⭐ (150)', delivery: 'Get it by Friday', category: 'action', age: '3-5 Years' },
  { id: 39, name: 'Racing Track Cars', price: 22.99, image: '/indoor.jpg', rating: '⭐⭐⭐⭐ (60)', delivery: 'FREE Delivery', category: 'action', age: '6-8 Years' },
  { id: 40, name: 'Pirate Ship Toy', price: 45.00, image: '/educational.jpg', rating: '⭐⭐⭐⭐⭐ (110)', delivery: 'Get it by Tomorrow', category: 'action', age: '9+ Years' },

  // Arts & Crafts (8)
  { id: 41, name: 'Playdough 10-Color Set', price: 12.99, image: 'https://tablarasatoys.com/wp-content/uploads/2020/08/Screen-Shot-2020-12-11-at-12.56.23-PM.png', rating: '⭐⭐⭐⭐⭐ (540)', delivery: 'Get it by Tomorrow', category: 'arts', age: '0-2 Years' },
  { id: 42, name: 'Kids Painting Canvas', price: 18.50, image: 'https://tse2.mm.bing.net/th/id/OIP.DUO_Inv-BLqgW3fifUwmGQHaHa?r=0&w=1024&h=1024&rs=1&pid=ImgDetMain&o=7&rm=3', rating: '⭐⭐⭐⭐ (65)', delivery: 'FREE Delivery', category: 'arts', age: '3-5 Years' },
  { id: 43, name: 'DIY Bead Jewelry Kit', price: 22.00, image: 'https://static.vecteezy.com/system/resources/previews/044/299/910/non_2x/happy-cute-cartoon-school-children-happy-kids-studying-and-learning-vector.jpg', rating: '⭐⭐⭐⭐⭐ (150)', delivery: 'Get it by Tuesday', category: 'arts', age: '6-8 Years' },
  { id: 44, name: 'Coloring Book Set', price: 9.99, image: 'https://img.freepik.com/premium-vector/set-cartoon-toys-including-robot-dinosaur-car-cube-each-toy-has-smiling-face-is-drawn-bright-colorful-style_339976-36350.jpg?semt=ais_hybrid', rating: '⭐⭐⭐⭐ (310)', delivery: 'FREE Delivery', category: 'arts', age: '9+ Years' },
  { id: 45, name: 'Clay Modeling Kit', price: 14.00, image: 'https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?auto=format&fit=crop&w=400&q=80', rating: '⭐⭐⭐⭐ (80)', delivery: 'FREE Delivery', category: 'arts', age: '0-2 Years' },
  { id: 46, name: 'Crayon Jumbo Pack', price: 6.50, image: '/outdoor.jpg', rating: '⭐⭐⭐⭐⭐ (420)', delivery: 'Get it by Tomorrow', category: 'arts', age: '3-5 Years' },
  { id: 47, name: 'Origami Paper Set', price: 8.99, image: '/indoor.jpg', rating: '⭐⭐⭐⭐ (90)', delivery: 'FREE Delivery', category: 'arts', age: '6-8 Years' },
  { id: 48, name: 'Sketchbook with Markers', price: 16.50, image: '/educational.jpg', rating: '⭐⭐⭐⭐⭐ (200)', delivery: 'Get it by Wednesday', category: 'arts', age: '9+ Years' },
];

export default function AllToys() {
  const [searchParams] = useSearchParams();
  const categoryFilter = searchParams.get('category');
  const ageFilter = searchParams.get('age');
  const searchQuery = searchParams.get('search');
  const { addToCart } = useCart();
  const { isLoggedIn } = useAuth();
  const navigate = useNavigate();

  const handleAddToCart = (toy) => {
    if (!isLoggedIn) {
      navigate('/login');
    } else {
      addToCart(toy);
    }
  };

  let filteredToys = toys;

  if (searchQuery) {
    const lowerQuery = searchQuery.toLowerCase();
    filteredToys = filteredToys.filter(t =>
      t.name.toLowerCase().includes(lowerQuery) ||
      t.category.toLowerCase().includes(lowerQuery)
    );
  }

  if (categoryFilter) {
    filteredToys = filteredToys.filter(t => t.category === categoryFilter);
  }
  if (ageFilter) {
    filteredToys = filteredToys.filter(t => t.age === ageFilter);
  }

  const getTitle = () => {
    if (searchQuery) return `Search Results for "${searchQuery}"`;
    if (categoryFilter) return `${categoryFilter.charAt(0).toUpperCase() + categoryFilter.slice(1)} Toys 🧸`;
    if (ageFilter) return `Toys for ${ageFilter} 🎂`;
    return 'All Toys 🧸';
  }

  return (
    <div style={{ paddingBottom: '4rem' }}>
      
      {/* Premium Hero Banner for Toys Page */}
      <div style={{ backgroundColor: 'var(--color-primary)', color: 'white', padding: '6rem 2rem 3rem 2rem', textAlign: 'center', borderBottomLeftRadius: '50px', borderBottomRightRadius: '50px', marginBottom: '3rem', position: 'relative', overflow: 'hidden' }}>
        {/* Decorative Circles */}
        <div style={{ position: 'absolute', width: '200px', height: '200px', backgroundColor: 'rgba(255,255,255,0.1)', borderRadius: '50%', top: '-50px', left: '-50px' }}></div>
        <div style={{ position: 'absolute', width: '150px', height: '150px', backgroundColor: 'rgba(255,255,255,0.1)', borderRadius: '50%', bottom: '20px', right: '-20px' }}></div>
        
        <button onClick={() => navigate(-1)} style={{ position: 'absolute', top: '6rem', left: '2rem', background: 'rgba(255,255,255,0.2)', border: 'none', fontSize: '1rem', cursor: 'pointer', padding: '0.5rem 1rem', borderRadius: '50px', color: 'white', fontWeight: 'bold', display: 'inline-flex', alignItems: 'center', gap: '0.5rem', backdropFilter: 'blur(5px)', transition: 'background 0.2s' }} onMouseOver={e => e.currentTarget.style.background='rgba(255,255,255,0.3)'} onMouseOut={e => e.currentTarget.style.background='rgba(255,255,255,0.2)'}>
          ⬅️ Back
        </button>

        <h1 style={{ fontSize: '3.5rem', marginBottom: '1rem', position: 'relative', zIndex: 1 }}>{getTitle()}</h1>
        <p style={{ fontSize: '1.2rem', opacity: 0.9, maxWidth: '600px', margin: '0 auto', position: 'relative', zIndex: 1 }}>Discover the most magical and premium selection of toys designed for joy, learning, and endless fun!</p>
      </div>

      <div className="container">
        
        {/* Filters Top Bar (Mockup for aesthetics) */}
        {!searchQuery && (
          <div className="glass" style={{ display: 'flex', gap: '1rem', padding: '1rem', marginBottom: '2rem', overflowX: 'auto', whiteSpace: 'nowrap', borderRadius: '50px', justifyContent: 'center' }}>
            <Link to="/toys" className="btn" style={{ background: !categoryFilter ? 'var(--color-primary)' : 'transparent', color: !categoryFilter ? 'white' : 'var(--color-text-dark)', border: 'none', borderRadius: '50px' }}>All</Link>
            <Link to="/toys?category=educational" className="btn" style={{ background: categoryFilter === 'educational' ? 'var(--color-primary)' : 'transparent', color: categoryFilter === 'educational' ? 'white' : 'var(--color-text-dark)', border: 'none', borderRadius: '50px' }}>Educational</Link>
            <Link to="/toys?category=outdoor" className="btn" style={{ background: categoryFilter === 'outdoor' ? 'var(--color-primary)' : 'transparent', color: categoryFilter === 'outdoor' ? 'white' : 'var(--color-text-dark)', border: 'none', borderRadius: '50px' }}>Outdoor</Link>
            <Link to="/toys?category=soft-toys" className="btn" style={{ background: categoryFilter === 'soft-toys' ? 'var(--color-primary)' : 'transparent', color: categoryFilter === 'soft-toys' ? 'white' : 'var(--color-text-dark)', border: 'none', borderRadius: '50px' }}>Soft Toys</Link>
          </div>
        )}

        <div className="product-grid">
          {filteredToys.length > 0 ? (
            filteredToys.map(toy => (
              <div key={toy.id} className="glass" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', transition: 'transform 0.3s, box-shadow 0.3s' }} onMouseOver={e => { e.currentTarget.style.transform = 'translateY(-8px)'; e.currentTarget.style.boxShadow = 'var(--shadow-lg)'; }} onMouseOut={e => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = 'var(--shadow-sm)'; }}>
                <Link to={`/product/${toy.id}`} style={{ display: 'block', width: '100%', height: '220px', marginBottom: '1.5rem', overflow: 'hidden', borderRadius: '15px', backgroundColor: '#fff', position: 'relative' }}>
                  <img src={toy.image} alt={toy.name} style={{ width: '100%', height: '100%', objectFit: 'contain', padding: '1rem', transition: 'transform 0.3s' }} onMouseOver={e => e.target.style.transform = 'scale(1.1)'} onMouseOut={e => e.target.style.transform = 'scale(1)'} />
                  <span style={{ position: 'absolute', top: '10px', right: '10px', background: 'rgba(255,255,255,0.8)', padding: '0.2rem 0.5rem', borderRadius: '50px', fontSize: '0.8rem', fontWeight: 'bold', color: 'var(--color-primary)', backdropFilter: 'blur(5px)' }}>{toy.age}</span>
                </Link>
                
                <h3 style={{ margin: '0 0 0.5rem 0', fontSize: '1.2rem', color: 'var(--color-text-dark)', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden', minHeight: '3em' }}>{toy.name}</h3>
                <div style={{ fontSize: '0.9rem', marginBottom: '1rem', color: '#f59e0b' }}>{toy.rating}</div>
                
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginTop: 'auto', marginBottom: '1.5rem' }}>
                  <div>
                    <span style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)', display: 'block' }}>Price</span>
                    <span style={{ color: 'var(--color-text-dark)', fontWeight: '900', fontSize: '1.6rem' }}>₹{toy.price.toFixed(2)}</span>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '0.5rem' }}>
                  <button onClick={() => handleAddToCart(toy)} className="btn btn-primary" style={{ flex: 1, padding: '0.8rem', fontSize: '0.95rem' }}>
                    🛒 Add
                  </button>
                  <Link to={`/product/${toy.id}`} className="btn btn-secondary" style={{ flex: 1, padding: '0.8rem', fontSize: '0.95rem', textAlign: 'center' }}>
                    View
                  </Link>
                </div>
              </div>
            ))
          ) : (
            <div style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '5rem 2rem' }}>
              <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>🧸</div>
              <h2 style={{ color: 'var(--color-text-dark)', fontSize: '2.5rem', marginBottom: '1rem' }}>No Toys Found!</h2>
              <p style={{ fontSize: '1.2rem', color: 'var(--color-text-muted)', marginBottom: '2rem' }}>We couldn't find any toys matching your search. Let's find something else to play with!</p>
              <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
                <Link to="/toys" className="btn btn-primary" style={{ padding: '1rem 2rem' }}>View All Toys</Link>
                <button onClick={() => navigate(-1)} className="btn btn-secondary" style={{ padding: '1rem 2rem' }}>Go Back</button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}