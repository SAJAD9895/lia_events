import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send, CheckCircle } from 'lucide-react';
import './Contact.css';

const Contact = () => {
  const [formStatus, setFormStatus] = useState('idle');

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormStatus('submitting');
    setTimeout(() => {
      setFormStatus('success');
      setTimeout(() => setFormStatus('idle'), 3000);
    }, 2000);
  };

  return (
    <section id="contact" className="contact section-padding">
      <div className="container">
        <div className="contact-grid">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="contact-info-section"
          >
            <span className="section-badge">Get In Touch</span>
            <h2 className="section-title">Plan Your Event <span>Today</span></h2>
            <p className="section-subtitle">
              Have a special occasion coming up? We would love to hear from you. 
              Let's create something extraordinary together.
            </p>

            <div className="info-items">
              {[
                { icon: Phone, label: 'Call Us', value: '+91 98765 43210' },
                { icon: Mail, label: 'Email Us', value: 'hello@liaevents.com' },
                { icon: MapPin, label: 'Visit Us', value: 'Thrissur, Kochi, Calicut' },
              ].map((item, i) => (
                <div key={i} className="info-item">
                  <div className="info-icon"><item.icon size={20} /></div>
                  <div className="info-text">
                    <p className="info-label">{item.label}</p>
                    <p className="info-value">{item.value}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="social-links">
              {['Facebook', 'Instagram', 'Twitter'].map((social) => (
                <a key={social} href="#" className="social-link">{social}</a>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="contact-form-section"
          >
            <form onSubmit={handleSubmit} className="contact-form">
              <div className="form-group">
                <label>Full Name</label>
                <input type="text" placeholder="John Doe" required />
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Phone Number</label>
                  <input type="tel" placeholder="+91 00000 00000" required />
                </div>
                <div className="form-group">
                  <label>Event Type</label>
                  <select required>
                    <option value="">Select Event</option>
                    <option value="wedding">Wedding</option>
                    <option value="birthday">Birthday</option>
                    <option value="corporate">Corporate</option>
                  </select>
                </div>
              </div>
              <div className="form-group">
                <label>Your Message</label>
                <textarea placeholder="Tell us more about your dream event..." rows="5" required></textarea>
              </div>

              <button 
                type="submit" 
                className={`btn-submit ${formStatus === 'success' ? 'success' : ''}`}
                disabled={formStatus !== 'idle'}
              >
                {formStatus === 'idle' && (
                  <>Send Message <Send size={18} /></>
                )}
                {formStatus === 'submitting' && (
                  <span className="loader"></span>
                )}
                {formStatus === 'success' && (
                  <>Message Sent! <CheckCircle size={18} /></>
                )}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
