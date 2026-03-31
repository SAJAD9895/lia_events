import React, { useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, CheckCircle2, Star, Calendar, MapPin, Users } from 'lucide-react';
import weddingImg from '../assets/images/wedding.png';
import birthdayImg from '../assets/images/birthday.png';
import corporateImg from '../assets/images/corporate.png';
import './ServiceDetail.css';

const serviceData = {
  weddings: {
    title: 'Luxury Weddings',
    subtitle: 'Where Your Forever Begins',
    description: 'We believe that every wedding is a unique story waiting to be told. Our team specializes in creating bespoke wedding experiences that reflect your personality and style. From intimate ceremonies to grand celebrations, we handle every detail with precision and care.',
    image: weddingImg,
    features: [
      'Bespoke Decor Design',
      'Venue Selection & Management',
      'Catering & Menu Planning',
      'Photography & Cinematography',
      'Guest Management & RSVs',
      'On-Day Coordination'
    ],
    stats: [
      { label: 'Weddings Done', value: '250+' },
      { label: 'Happy Couples', value: '500+' },
      { label: 'Expert Staff', value: '15' }
    ]
  },
  birthdays: {
    title: 'Magical Birthdays',
    subtitle: 'Celebrating Life\'s Milestones',
    description: 'Make your birthday celebration truly unforgettable. Whether it\'s a first birthday, a sweet sixteen, or a milestone golden jubilee, we bring creativity and energy to every party. Our thematic decorations and entertainment options ensure a magical experience for all ages.',
    image: birthdayImg,
    features: [
      'Thematic Decorations',
      'Custom Cake Design',
      'Professional Entertainment',
      'Interactive Activity Zones',
      'Creative Catering',
      'Photography & Photo Booths'
    ],
    stats: [
      { label: 'Parties Held', value: '400+' },
      { label: 'Themes Created', value: '100+' },
      { label: 'Fun Guaranteed', value: '100%' }
    ]
  },
  corporate: {
    title: 'Corporate Events',
    subtitle: 'Elite Professionalism for Every Occasion',
    description: 'LIA Events provides seamless execution for corporate conferences, product launches, and award ceremonies. We understand the importance of brand image and deliver professional setups that impress your clients and motivate your team.',
    image: corporateImg,
    features: [
      'State-of-the-art AV Setup',
      'Stage & Backdrop Design',
      'Guest Speaker Coordination',
      'Live Streaming Services',
      'Corporate Gifting',
      'Logistics & Travel Support'
    ],
    stats: [
      { label: 'Events Managed', value: '150+' },
      { label: 'Corporate Partners', value: '80+' },
      { label: 'Success Rate', value: '100%' }
    ]
  }
};

const ServiceDetail = () => {
  const { serviceId } = useParams();
  const navigate = useNavigate();
  const data = serviceData[serviceId];

  useEffect(() => {
    window.scrollTo(0, 0);
    if (!data) {
      navigate('/');
    }
  }, [data, navigate]);

  if (!data) return null;

  return (
    <motion.div 
      className="service-detail-page"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <div className="detail-hero" style={{ backgroundImage: `url(${data.image})` }}>
        <div className="detail-overlay"></div>
        <div className="container detail-hero-content">
          <Link to="/" className="back-link">
            <ArrowLeft size={18} /> Back to Home
          </Link>
          <motion.h1 
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            {data.title}
          </motion.h1>
          <motion.p
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            {data.subtitle}
          </motion.p>
        </div>
      </div>

      <div className="container detail-content section-padding">
        <div className="detail-grid">
          <motion.div 
            className="detail-main"
            initial={{ x: -30, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            <h2 className="section-title">Overview</h2>
            <p className="detail-desc">{data.description}</p>
            
            <div className="features-section">
              <h3>What We Offer</h3>
              <div className="features-list">
                {data.features.map((feature, i) => (
                  <div key={i} className="feature-item">
                    <CheckCircle2 className="feature-icon" size={20} />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          <motion.aside 
            className="detail-sidebar"
            initial={{ x: 30, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            <div className="stats-box">
              {data.stats.map((stat, i) => (
                <div key={i} className="stat-item">
                  <span className="stat-value">{stat.value}</span>
                  <span className="stat-label">{stat.label}</span>
                </div>
              ))}
            </div>

            <div className="booking-cta">
              <h3>Ready to start?</h3>
              <p>Contact our team today to begin planning your perfect {serviceId.slice(0, -1)}.</p>
              <Link to="/#contact" className="btn btn-primary w-full">
                Enquire Now
              </Link>
            </div>
          </motion.aside>
        </div>
      </div>
    </motion.div>
  );
};

export default ServiceDetail;
