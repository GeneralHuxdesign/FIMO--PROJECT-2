import React from 'react';
import { motion } from 'framer-motion';
import './About.css';

const About = () => {
  return (
    <section className="about" id="services">
      <div className="about-container">
        <div className="about-grid">
          <motion.div 
            className="about-content"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="section-title">BEYOND <br/><span className="text-gradient">THE LENS</span></h2>
            <p className="about-text">
              We are a collective of directors, cinematographers, and visual artists dedicated to pushing the boundaries of spatial and visual storytelling. Using cutting-edge technology and a cinematic approach, we transform brand narratives into visceral experiences that captivate and inspire.
            </p>
            
            <div className="stats-container">
              <div className="stat-item">
                <h4 className="stat-number">150+</h4>
                <p className="stat-label">Projects</p>
              </div>
              <div className="stat-item">
                <h4 className="stat-number">12</h4>
                <p className="stat-label">Awards</p>
              </div>
              <div className="stat-item">
                <h4 className="stat-number">5</h4>
                <p className="stat-label">Continents</p>
              </div>
            </div>
          </motion.div>
          
          <motion.div 
            className="about-visuals"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="visual-card main-visual">
              <img src="https://images.unsplash.com/photo-1518116172605-7f55b111400d?auto=format&fit=crop&q=80&w=800" alt="Behind the scenes" />
            </div>
            <div className="visual-card secondary-visual">
              <img src="https://images.unsplash.com/photo-1598899134739-24c46f58b8c0?auto=format&fit=crop&q=80&w=600" alt="Camera gear" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
