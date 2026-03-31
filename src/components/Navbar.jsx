import React, { useState, useEffect } from 'react';
import { Menu, X, Phone } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useLocation } from 'react-router-dom';
import './Navbar.css';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === '/';

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { title: 'Home', href: '#home' },
    { title: 'Services', href: '#services' },
    { title: 'Portfolio', href: '#portfolio' },
    { title: 'Locations', href: '#locations' },
    { title: 'Contact', href: '#contact' },
  ];

  return (
    <nav className={`navbar ${isScrolled || !isHome ? 'scrolled' : ''}`}>
      <div className="container nav-content">
        <Link to="/" className="logo">
          LIA<span>EVENTS</span>
        </Link>

        <ul className="nav-links desktop-only">
          {navLinks.map((link) => (
            <li key={link.title}>
              {isHome ? (
                <a href={link.href}>{link.title}</a>
              ) : (
                <Link to={`/${link.href}`}>{link.title}</Link>
              )}
            </li>
          ))}
        </ul>

        <div className="nav-actions">
          <Link to="/#contact" className="btn btn-secondary desktop-only">
            Book Event
          </Link>
          <button 
            className="mobile-toggle"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            className="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
          >
            <ul>
              {navLinks.map((link) => (
                <li key={link.title}>
                  {isHome ? (
                    <a 
                      href={link.href}
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      {link.title}
                    </a>
                  ) : (
                    <Link 
                      to={`/${link.href}`}
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      {link.title}
                    </Link>
                  )}
                </li>
              ))}
              <li>
                <Link 
                  to="/#contact" 
                  className="btn btn-secondary"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Book Event
                </Link>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
