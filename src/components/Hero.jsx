import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import heroBg from '../assets/images/hero_bg.png';
import './Hero.css';

const Hero = () => {
  return (
    <section id="home" className="hero">
      {/* Real Background Image with Ken Burns Animation */}
      <motion.div 
        className="hero-img-bg"
        style={{ backgroundImage: `url(${heroBg})` }}
        initial={{ scale: 1.15 }}
        animate={{ scale: 1 }}
        transition={{ duration: 8, ease: 'easeOut' }}
      />

      {/* Layered Overlays for depth */}
      <div className="hero-overlay-dark" />
      <div className="hero-overlay-gradient" />

      {/* Animated floating golden particles */}
      <div className="particles-container">
        {[...Array(14)].map((_, i) => (
          <motion.span
            key={i}
            className="particle"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              width: `${4 + Math.random() * 8}px`,
              height: `${4 + Math.random() * 8}px`,
            }}
            animate={{
              y: [0, -40 - Math.random() * 40, 0],
              opacity: [0, 0.7, 0],
            }}
            transition={{
              duration: 4 + Math.random() * 4,
              repeat: Infinity,
              delay: Math.random() * 4,
              ease: 'easeInOut',
            }}
          />
        ))}
      </div>

      <div className="container hero-content">
        {/* Badge */}
        <motion.span
          className="hero-badge"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.7 }}
        >
          ✦ Premium Event Management
        </motion.span>

        {/* Main Headline */}
        <motion.h1
          className="hero-title"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.9 }}
        >
          Crafting <br />
          <span className="hero-title-accent">Unforgettable</span> <br />
          Moments
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          className="hero-subtitle"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1, duration: 0.8 }}
        >
          LIA transforms your vision into a stunning reality — from grand weddings 
          to elite corporate events across Thrissur, Kochi &amp; Calicut.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          className="hero-btns"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.4, duration: 0.7 }}
        >
          <a href="#contact" className="btn btn-primary">
            Book Event <ArrowRight size={18} />
          </a>
          <a href="#services" className="btn btn-outline">
            Explore Services
          </a>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div 
        className="scroll-indicator"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
      >
        <div className="mouse">
          <div className="wheel" />
        </div>
        <span>Scroll</span>
      </motion.div>
    </section>
  );
};

export default Hero;
