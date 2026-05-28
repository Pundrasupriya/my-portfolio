import React, { useState, useEffect } from 'react';
import SkillCard from '../components/SkillCard';
import './Skills.css';
import axios from 'axios';

const Skills = () => {
  const [skills, setSkills] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('all');

  useEffect(() => {
    fetchSkills();
  }, []);

  const fetchSkills = async () => {
    try {
      setLoading(true);
      const response = await axios.get('http://localhost:5000/api/skills');
      setSkills(response.data);
    } catch (error) {
      console.error('Error fetching skills:', error);
      setSampleSkills();
    } finally {
      setLoading(false);
    }
  };

  const setSampleSkills = () => {
    setSkills([
      {
        _id: '1',
        name: 'React',
        category: 'frontend',
        proficiency: 'expert',
        yearsOfExperience: 3
      },
      {
        _id: '2',
        name: 'Node.js',
        category: 'backend',
        proficiency: 'advanced',
        yearsOfExperience: 3
      }
    ]);
  };

  const categories = ['all', 'frontend', 'backend', 'database', 'devops', 'tools', 'languages'];

  const filteredSkills = selectedCategory === 'all'
    ? skills
    : skills.filter(skill => skill.category === selectedCategory);

  const skillsByCategory = {};
  filteredSkills.forEach(skill => {
    if (!skillsByCategory[skill.category]) {
      skillsByCategory[skill.category] = [];
    }
    skillsByCategory[skill.category].push(skill);
  });

  return (
    <div className="skills">
      <h1>Skills & Expertise</h1>
      <p className="subtitle">Technologies and tools I work with</p>

      <div className="category-filter">
        {categories.map(cat => (
          <button
            key={cat}
            className={`category-btn ${selectedCategory === cat ? 'active' : ''}`}
            onClick={() => setSelectedCategory(cat)}
          >
            {cat.charAt(0).toUpperCase() + cat.slice(1).replace('-', ' ')}
          </button>
        ))}
      </div>

      {loading ? (
        <p className="loading">Loading skills...</p>
      ) : filteredSkills.length === 0 ? (
        <p className="no-skills">No skills found in this category</p>
      ) : (
        <div className="skills-container">
          {Object.entries(skillsByCategory).map(([category, categorySkills]) => (
            <div key={category} className="skill-section">
              <h2>{category.charAt(0).toUpperCase() + category.slice(1)}</h2>
              <div className="skills-list">
                {categorySkills.map(skill => (
                  <SkillCard key={skill._id} skill={skill} />
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Skills;
