import React from 'react';
import { Link } from 'react-router-dom';
import { FaArrowRight } from 'react-icons/fa';
import './Home.css';

const Home = () => {
  return (
    <div className="home">
      <section className="hero">
        <div className="hero-content">
          <h1 className="title">Hi, I'm Pundra Supriya</h1>
          <p className="subtitle">Full Stack Developer | Problem Solver | Tech Enthusiast</p>
          <p className="description">
            Crafting beautiful and functional web applications with modern technologies.
            Passionate about learning new skills and delivering exceptional user experiences.
          </p>
          <div className="cta-buttons">
            <Link to="/projects" className="btn btn-primary">
              View My Work <FaArrowRight />
            </Link>
            <Link to="/contact" className="btn btn-secondary">
              Get in Touch
            </Link>
          </div>
        </div>
      </section>

      <section className="featured-section">
        <h2>Featured Projects</h2>
        <p className="section-subtitle">A selection of recent work</p>
        <Link to="/projects" className="view-all">View All Projects →</Link>
      </section>

      <section className="skills-preview">
        <h2>Skills & Expertise</h2>
        <div className="skills-grid">
          <div className="skill-category-card">
            <h3>Frontend</h3>
            <p>React, JavaScript, HTML5, CSS3, Responsive Design</p>
          </div>
          <div className="skill-category-card">
            <h3>Backend</h3>
            <p>Node.js, Express, Python, Django, Flask</p>
          </div>
          <div className="skill-category-card">
            <h3>Database</h3>
            <p>MongoDB, PostgreSQL, MySQL, Firebase</p>
          </div>
          <div className="skill-category-card">
            <h3>Tools & DevOps</h3>
            <p>Git, Docker, AWS, Heroku, CI/CD</p>
          </div>
        </div>
      </section>

      <section className="cta-section">
        <h2>Ready to Work Together?</h2>
        <p>I'm always open to new opportunities and interesting projects.</p>
        <Link to="/contact" className="btn btn-primary btn-large">
          Start a Project
        </Link>
      </section>
    </div>
  );
};

export default Home;
