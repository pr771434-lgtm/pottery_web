import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaWhatsapp, FaMapMarkerAlt, FaPhoneAlt, FaEnvelope, FaStar, FaHands, FaSearch, FaLeaf } from 'react-icons/fa';
import './App.css';

const App = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");

  // 20 Pottery Products with Categories
  const allProducts = Array.from({ length: 20 }, (_, i) => ({
    id: i + 1,
    name: i % 3 === 0 ? `Terracotta Soup Bowl v${i+1}` : i % 3 === 1 ? `Glazed Ceramic Bowl v${i+1}` : `Rustic Clay Bowl v${i+1}`,
    category: i % 3 === 0 ? "Terracotta" : i % 3 === 1 ? "Ceramic" : "Rustic",
    price: 499 + (i * 20),
    oldPrice: 999 + (i * 20),
    image: `https://via.placeholder.com/400x400/F5F5DC/8B4513?text=Bowl+${i + 1}`,
    rating: 5
  }));

  // Filtering Logic
  const filteredProducts = allProducts.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = activeCategory === "All" || product.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="pottery-root">
      <motion.a href="https://wa.me/91XXXXXXXXXX" className="whatsapp-float" target="_blank" whileHover={{ scale: 1.1 }}>
        <FaWhatsapp /> <span>Inquiry</span>
      </motion.a>

      <nav className="pottery-nav">
        <div className="nav-top">
          <div className="brand-logo">SYLEKT<span>POTTERY</span></div>
          
          {/* Working Search Bar */}
          <div className="search-bar">
            <FaSearch className="search-icon" />
            <input 
              type="text" 
              placeholder="Search handmade bowls..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <div className="nav-links">
            <a href="#collection">Collection</a>
            <a href="#contact">Contact</a>
          </div>
        </div>
      </nav>

      <header className="hero-pottery">
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="hero-overlay">
          <span className="craft-tag"><FaHands /> Hand-Thrown in Indore</span>
          <h1>Elegance In <br /><span className="highlight">Every Curve</span></h1>
          <p>Organic, handmade bowls crafted with passion and earth.</p>
          <a href="#collection" className="explore-btn">Shop Now</a>
        </motion.div>
      </header>

      {/* Category Tabs */}
      <section id="collection" className="grid-section">
        <div className="section-title">
          <h2>Our Pottery Gallery</h2>
          <div className="filter-tabs">
            {["All", "Terracotta", "Ceramic", "Rustic"].map(cat => (
              <button 
                key={cat} 
                className={activeCategory === cat ? "active" : ""} 
                onClick={() => setActiveCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
        
        <motion.div layout className="pottery-grid">
          <AnimatePresence>
            {filteredProducts.map((p) => (
              <motion.div 
                key={p.id} 
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="pottery-card"
              >
                <div className="img-box">
                  <img src={p.image} alt={p.name} />
                  <div className="item-badge">{p.category}</div>
                </div>
                <div className="details-box">
                  <div className="stars-row">
                    {[...Array(p.rating)].map((_, i) => <FaStar key={i} />)}
                  </div>
                  <h3>{p.name}</h3>
                  <div className="price-tag">
                    <span className="price-new">₹{p.price}</span>
                    <span className="price-old">₹{p.oldPrice}</span>
                  </div>
                  <a href="#" className="amazon-btn-minimal">Buy on Amazon</a>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
        
        {filteredProducts.length === 0 && (
          <p className="no-results">Oops! No bowls found in this category.</p>
        )}
      </section>

      {/* Workshop Location & Info */}
      <section id="story" className="story-section">
        <div className="story-grid">
          <div className="story-card">
            <h2>THE ART OF POTTERY</h2>
            <p>At Sylekt Pottery, hum mitti ko ek naya jeevan dete hain. Hamari Indore workshop mein har ek bowl ko pahiye par haathon se banaya jata hai.</p>
          </div>
          <div className="story-card loc-card">
            <h3><FaMapMarkerAlt /> OUR STUDIO</h3>
            <p>101, Silver Mall, RNT Marg, Indore, MP</p>
            <div className="contact-info">
              <p><FaPhoneAlt /> +91 98765 43210</p>
              <p><FaEnvelope /> hello@sylekt.in</p>
            </div>
          </div>
        </div>
      </section>

      <footer id="contact" className="pottery-footer">
        <div className="f-logo">SYLEKT<span>.</span></div>
        <p>© 2026 Sylekt Us | Fine Handmade Pottery</p>
      </footer>
    </div>
  );
};

export default App;