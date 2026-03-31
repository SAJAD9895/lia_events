import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, ArrowUpRight } from 'lucide-react';
import './Locations.css';

const LocationCard = ({ name, address, phone, delay }) => (
  <motion.div
    initial={{ opacity: 0, x: -30 }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={{ once: true }}
    transition={{ delay, duration: 0.6 }}
    className="location-card"
  >
    <div className="location-icon">
      <MapPin size={24} />
    </div>
    <div className="location-details">
      <h3 className="location-name">{name}</h3>
      <p className="location-address">{address}</p>
      <p className="location-phone">{phone}</p>
      <a href={`https://maps.google.com/?q=${name}`} target="_blank" rel="noreferrer" className="location-map">
        Get Directions <ArrowUpRight size={14} />
      </a>
    </div>
  </motion.div>
);

const Locations = () => {
  const offices = [
    { name: 'Thrissur', address: '12/A Sky Tower, Main Road', phone: '+91 98765 43210', delay: 0.2 },
    { name: 'Kochi', address: '45 Marine Drive, MG Road', phone: '+91 98765 43211', delay: 0.4 },
    { name: 'Calicut', address: '78 Hi-Lite Mall, Bypass Rd', phone: '+91 98765 43212', delay: 0.6 },
  ];

  return (
    <section id="locations" className="locations section-padding">
      <div className="container">
        <div className="locations-grid">
          <div className="locations-intro">
            <span className="section-badge">Our Presence</span>
            <h2 className="section-title">Serving You <span>Everywhere</span></h2>
            <p className="section-subtitle">
              We have strategically located offices in Kerala's leading cities 
              to provide you with the best service.
            </p>
            <div className="locations-status">
              <div className="status-item">
                <span className="pulse"></span>
                <span>Active 24/7 Support</span>
              </div>
            </div>
          </div>

          <div className="locations-list">
            {offices.map((office, i) => (
              <LocationCard key={i} {...office} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Locations;
