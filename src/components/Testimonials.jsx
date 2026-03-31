import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Quote, ChevronLeft, ChevronRight, Star } from 'lucide-react';
import './Testimonials.css';

const testimonials = [
  {
    name: 'Anjali Menon',
    role: 'Bride',
    text: 'LIA made our wedding day absolutely magical. From the decor to the coordination, everything was beyond perfect. Highly recommended!',
    rating: 5,
    image: 'https://i.pravatar.cc/150?u=anjali',
  },
  {
    name: 'Rahul Sharma',
    role: 'CEO, TechSolutions',
    text: 'Our annual corporate gala was managed flawlessly by LIA. Their professionalism and attention to detail are unparalleled.',
    rating: 5,
    image: 'https://i.pravatar.cc/150?u=rahul',
  },
  {
    name: 'Sarah Joseph',
    role: 'Parent',
    text: 'My daughter still talks about her birthday party. The theme, the entertainment, and the cake were all top-notch. Thank you LIA!',
    rating: 5,
    image: 'https://i.pravatar.cc/150?u=sarah',
  },
];

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  useEffect(() => {
    const interval = setInterval(nextTestimonial, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="testimonials" className="testimonials section-padding">
      <div className="container">
        <div className="section-header">
          <span className="section-badge">Testimonials</span>
          <h2 className="section-title">Words from <span>Happy Clients</span></h2>
        </div>

        <div className="testimonials-slider">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.5 }}
              className="testimonial-card"
            >
              <div className="quote-icon">
                <Quote size={40} />
              </div>
              <p className="testimonial-text">"{testimonials[currentIndex].text}"</p>
              <div className="testimonial-rating">
                {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                  <Star key={i} size={16} fill="var(--secondary)" color="var(--secondary)" />
                ))}
              </div>
              <div className="testimonial-footer">
                <img src={testimonials[currentIndex].image} alt={testimonials[currentIndex].name} className="client-img" />
                <div className="client-info">
                  <h4 className="client-name">{testimonials[currentIndex].name}</h4>
                  <p className="client-role">{testimonials[currentIndex].role}</p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="slider-controls">
            <button className="slider-btn prev" onClick={prevTestimonial}>
              <ChevronLeft size={24} />
            </button>
            <button className="slider-btn next" onClick={nextTestimonial}>
              <ChevronRight size={24} />
            </button>
          </div>

          <div className="slider-dots">
            {testimonials.map((_, i) => (
              <span
                key={i}
                className={`dot ${i === currentIndex ? 'active' : ''}`}
                onClick={() => setCurrentIndex(i)}
              ></span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
