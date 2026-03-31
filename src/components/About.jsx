import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Users, Calendar, Award } from 'lucide-react';
import './About.css';

const StatCard = ({ icon: Icon, title, value, delay }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ delay, duration: 0.5 }}
    className="stat-card"
  >
    <div className="stat-icon"><Icon size={24} /></div>
    <div className="stat-content">
      <h3 className="stat-value">{value}</h3>
      <p className="stat-title">{title}</p>
    </div>
  </motion.div>
);

const About = () => {
  const stats = [
    { icon: Calendar, title: 'Events Managed', value: '500+', delay: 0.2 },
    { icon: Users, title: 'Happy Clients', value: '1200+', delay: 0.3 },
    { icon: Award, title: 'Awards Won', value: '25+', delay: 0.4 },
    { icon: CheckCircle2, title: 'Success Rate', value: '100%', delay: 0.5 },
  ];

  const features = [
    'Bespoke Event Planning',
    'Premium Decor & Logistics',
    'Luxury Venue Management',
    'Professional Coordination',
  ];

  return (
    <section id="about" className="about section-padding">
      <div className="container">
        <div className="about-grid">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="about-content"
          >
            <span className="section-badge">Since 2012</span>
            <h2 className="section-title">
              We Craft More Than Just Events, We Create <span>Memories</span>.
            </h2>
            <p className="about-description">
              LIA Events is a premier event management company based in Thrissur, Kochi, 
              and Calicut. We specialize in bringing your dreams to life through 
              impeccable planning and a keen eye for detail. Our team of experts 
              is dedicated to delivering excellence in every celebration.
            </p>
            <div className="about-features">
              {features.map((feature, i) => (
                <div key={i} className="about-feature">
                  <CheckCircle2 className="feature-icon" size={20} />
                  <span>{feature}</span>
                </div>
              ))}
            </div>
          </motion.div>

          <div className="about-stats">
            <div className="stats-grid">
              {stats.map((stat, i) => (
                <StatCard key={i} {...stat} />
              ))}
            </div>
            <motion.div 
              className="about-image"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className="image-overlay"></div>
              <div className="image-border"></div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
