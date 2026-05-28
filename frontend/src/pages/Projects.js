import React, { useState, useEffect } from 'react';
import ProjectCard from '../components/ProjectCard';
import './Projects.css';
import axios from 'axios';

const Projects = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    fetchProjects();
  }, [filter]);

  const fetchProjects = async () => {
    try {
      setLoading(true);
      const url = filter === 'all' 
        ? 'http://localhost:5000/api/projects'
        : `http://localhost:5000/api/projects?category=${filter}`;
      
      const response = await axios.get(url);
      setProjects(response.data);
    } catch (error) {
      console.error('Error fetching projects:', error);
      // Set sample projects for demo
      setSampleProjects();
    } finally {
      setLoading(false);
    }
  };

  const setSampleProjects = () => {
    setProjects([
      {
        _id: '1',
        title: 'Sample Project 1',
        description: 'A full-stack web application',
        technologies: ['React', 'Node.js', 'MongoDB'],
        category: 'web'
      }
    ]);
  };

  const categories = ['all', 'web', 'mobile', 'machine-learning', 'other'];

  return (
    <div className="projects">
      <h1>My Projects</h1>
      <p className="subtitle">Check out some of my recent work and side projects</p>

      <div className="filter-buttons">
        {categories.map(cat => (
          <button
            key={cat}
            className={`filter-btn ${filter === cat ? 'active' : ''}`}
            onClick={() => setFilter(cat)}
          >
            {cat.charAt(0).toUpperCase() + cat.slice(1)}
          </button>
        ))}
      </div>

      {loading ? (
        <p className="loading">Loading projects...</p>
      ) : projects.length === 0 ? (
        <p className="no-projects">No projects found. Add your projects to get started!</p>
      ) : (
        <div className="projects-grid">
          {projects.map(project => (
            <ProjectCard key={project._id} project={project} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Projects;
