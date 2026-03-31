import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Gift, Building2, Star, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import weddingImg from '../assets/images/wedding.png';
import birthdayImg from '../assets/images/birthday.png';
import corporateImg from '../assets/images/corporate.png';
import './Services.css';

const ServiceCard = ({ icon: Icon, title, description, image, delay, slug }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ delay, duration: 0.6 }}
    className="service-card"
    whileHover={{ y: -10 }}
  >
    <div className="service-image-container">
      <img src={image} alt={title} className="service-image" />
      <div className="service-overlay"></div>
      <div className="service-icon-floating">
        <Icon size={24} />
      </div>
    </div>
    <div className="service-info">
      <h3 className="service-title">{title}</h3>
      <p className="service-description">{description}</p>
      <ul className="service-highlights">
        <li><Star size={14} className="star-icon" /> Premium Planning</li>
        <li><Star size={14} className="star-icon" /> Custom Decor</li>
      </ul>
      <Link to={`/services/${slug}`} className="service-link">
        View Details <ArrowRight size={14} />
      </Link>
    </div>
  </motion.div>
);

const Services = () => {
  const services = [
    {
      icon: Heart,
      title: 'Weddings',
      slug: 'weddings',
      description: 'Elegant ceremonies and grand receptions tailored to your unique love story.',
      image: weddingImg,
      delay: 0.2,
    },
    {
      icon: Gift,
      title: 'Birthdays',
      slug: 'birthdays',
      description: 'Magical celebrations with creative themes and high-energy entertainment.',
      image: birthdayImg,
      delay: 0.4,
    },
    {
      icon: Building2,
      title: 'Corporate Events',
      slug: 'corporate',
      description: 'Professional conferences and galas managed with precision and class.',
      image: corporateImg,
      delay: 0.6,
    },
  ];

  return (
    <section id="services" className="services section-padding">
      <div className="container">
        <div className="section-header">
          <span className="section-badge">Our Expertise</span>
          <h2 className="section-title">Bespoke <span>Services</span></h2>
          <p className="section-subtitle">
            We provide a wide range of event management services to make your 
            special occasions truly unforgettable.
          </p>
        </div>

        <div className="services-grid">
          {services.map((service, i) => (
            <ServiceCard key={i} {...service} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
