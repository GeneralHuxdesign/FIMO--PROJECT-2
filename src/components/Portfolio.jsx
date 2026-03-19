import React from 'react';
import { motion } from 'framer-motion';
import { Play } from 'lucide-react';
import './Portfolio.css';

const projects = [
  { id: 1, title: 'Neon Nights', category: 'Commercial', image: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&q=80&w=800' },
  { id: 2, title: 'Echoes of Silence', category: 'Short Film', image: 'https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&q=80&w=800' },
  { id: 3, title: 'Velocity', category: 'Automotive', image: 'https://images.unsplash.com/photo-1542362567-b07e54358753?auto=format&fit=crop&q=80&w=800' },
  { id: 4, title: 'Urban Pulse', category: 'Documentary', image: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&q=80&w=800' },
];

const Portfolio = () => {
  return (
    <section className="portfolio" id="work">
      <div className="portfolio-container">
        <motion.div 
          className="section-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title">FEATURED <span className="text-gradient">WORK</span></h2>
          <p className="section-subtitle">Discover our latest cinematic achievements.</p>
        </motion.div>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <motion.div 
              className="project-card" 
              key={project.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className="project-image-container">
                <img src={project.image} alt={project.title} className="project-image" />
                <div className="project-overlay">
                  <div className="play-button-container">
                    <Play size={32} color="white" fill="white" className="play-icon" />
                  </div>
                </div>
              </div>
              <div className="project-info">
                <div>
                  <h3 className="project-title">{project.title}</h3>
                  <p className="project-category">{project.category}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        
        <div className="portfolio-cta">
          <button className="secondary-btn">View All Projects</button>
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
