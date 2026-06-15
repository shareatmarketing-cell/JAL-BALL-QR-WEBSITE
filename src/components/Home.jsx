import React from 'react';
import { motion } from 'framer-motion';
import { Link } from '../router';
import './Home.css';

export default function Home() {
  return (
    <div className="home-container">
      {/* Brand Hero Banner */}
      <section className="brand-hero">
        <div className="hero-content">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="brand-title"
          >
            Welcome to <span className="highlight">Shareat Jall Ball</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="brand-subtitle"
          >
            Savor the authentic taste of street style snacks, crafted hygienically with whole wheat goodness and premium flavors.
          </motion.p>
        </div>
        <div className="hero-bg-accent" />
      </section>

      {/* Product Showcase Section */}
      <section className="product-section">
        <div className="section-header">
          <h2>Our Products</h2>
          <div className="accent-bar"></div>
        </div>

        <div className="product-grid">
          <Link to="/mint" className="product-card-link">
            <motion.div
              whileHover={{ y: -10, scale: 1.02 }}
              transition={{ type: 'spring', stiffness: 300, damping: 20 }}
              className="product-card"
            >
              <div className="product-image-container">
                <img
                  src="/jalballs.png"
                  alt="Shareat Jal Balls 50 Pcs Pani Puri Kit"
                  className="product-image"
                />
                <span className="product-badge">🔥 Best Seller</span>
              </div>
              <div className="product-details">
                <h3 className="product-title">Jal Balls Pani Puri Kit</h3>
                <p className="product-description">
                  A complete, hygienically prepared pani puri kit with whole wheat balls, concentrated mint water paste, and sweet imli paste.
                </p>
                <div className="product-meta">
                  <span className="product-qty">50 Pcs Pack</span>
                  <span className="product-price">Premium Quality</span>
                </div>
                <div className="product-cta">
                  <span>Explore Product</span>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="arrow-icon"
                  >
                    <line x1="5" y1="12" x2="19" y2="12"></line>
                    <polyline points="12 5 19 12 12 19"></polyline>
                  </svg>
                </div>
              </div>
            </motion.div>
          </Link>
        </div>
      </section>
    </div>
  );
}
