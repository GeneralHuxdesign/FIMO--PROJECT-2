import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import './Contact.css';

const Contact = () => {
  return (
    <section className="contact" id="about">
      <div className="contact-container glass-card">
        <div className="contact-grid">
          <motion.div 
            className="contact-info"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="section-title">LET'S CAUSE A <br/> <span className="text-gradient">SCENE</span></h2>
            <p className="contact-text">
              Ready to elevate your brand's visual identity? Reach out to discuss your next big project.
            </p>
            
            <div className="contact-details">
              <p>hello@luminavisuals.com</p>
              <p>+1 (555) 123-4567</p>
              <p>Los Angeles, CA</p>
            </div>
          </motion.div>
          
          <motion.div 
            className="contact-form-container"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <form className="contact-form" onSubmit={(e) => e.preventDefault()}>
              <div className="form-group">
                <input type="text" placeholder="Name" required className="form-input" />
              </div>
              <div className="form-group">
                <input type="email" placeholder="Email" required className="form-input" />
              </div>
              <div className="form-group">
                <textarea placeholder="Tell us about your project" required className="form-input" rows="4"></textarea>
              </div>
              <button type="submit" className="submit-btn">
                Send Message <ArrowRight size={20} />
              </button>
            </form>
          </motion.div>
        </div>
      </div>
      
      <footer className="footer">
        <p>&copy; {new Date().getFullYear()} Lumina Visuals. All rights reserved.</p>
      </footer>
    </section>
  );
};

export default Contact;
