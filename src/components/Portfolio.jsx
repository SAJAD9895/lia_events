import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Search } from 'lucide-react';
import './Portfolio.css';

const Portfolio = () => {
  const [selectedImage, setSelectedImage] = useState(null);

  const images = [
    { url: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80', category: 'Wedding' },
    { url: 'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&q=80', category: 'Birthday' },
    { url: 'https://images.unsplash.com/photo-1505373877841-8d25f7d46678?auto=format&fit=crop&q=80', category: 'Corporate' },
    { url: 'https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?auto=format&fit=crop&q=80', category: 'Wedding' },
    { url: 'https://images.unsplash.com/photo-1472653431158-6364773b2a56?auto=format&fit=crop&q=80', category: 'Birthday' },
    { url: 'https://images.unsplash.com/photo-1540575861501-7cf05a4b125a?auto=format&fit=crop&q=80', category: 'Corporate' },
  ];

  return (
    <section id="portfolio" className="portfolio section-padding">
      <div className="container">
        <div className="section-header">
          <span className="section-badge">Gallery</span>
          <h2 className="section-title">A Glimpse of <span>Perfection</span></h2>
          <p className="section-subtitle">
            Take a look at some of the stunning events we have curated for our 
            exclusive clients.
          </p>
        </div>

        <div className="portfolio-grid" id="gallery-grid">
          {images.map((image, i) => (
            <motion.div
              key={i}
              className="portfolio-item"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              onClick={() => setSelectedImage(image.url)}
            >
              <img src={image.url} alt={image.category} className="portfolio-img" />
              <div className="portfolio-overlay">
                <Search size={32} color="#fff" />
                <span className="portfolio-category">{image.category}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selectedImage && (
          <motion.div
            className="lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImage(null)}
          >
            <button className="lightbox-close" onClick={() => setSelectedImage(null)}>
              <X size={32} />
            </button>
            <motion.img
              src={selectedImage}
              alt="Preview"
              className="lightbox-img"
              initial={{ scale: 0.5 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.5 }}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Portfolio;
