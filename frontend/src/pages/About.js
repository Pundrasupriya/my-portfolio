import React, { useState, useEffect } from 'react';
import './About.css';
import axios from 'axios';

const About = () => {
  const [about, setAbout] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAbout();
  }, []);

  const fetchAbout = async () => {
    try {
      setLoading(true);
      const response = await axios.get('http://localhost:5000/api/about');
      setAbout(response.data);
    } catch (error) {
      console.error('Error fetching about:', error);
      setDefaultAbout();
    } finally {
      setLoading(false);
    }
  };

  const setDefaultAbout = () => {
    setAbout({
      bio: 'I am a full-stack developer passionate about creating beautiful and functional web applications.',
      fullBio: 'With experience in various technologies and frameworks, I focus on delivering high-quality solutions that meet user needs. I enjoy problem-solving and continuous learning.',
      education: [
        {
          degree: 'Bachelor of Technology',
          university: 'Your University',
          field: 'Computer Science',
          graduationYear: 2022
        }
      ],
      experience: [
        {
          title: 'Full Stack Developer',
          company: 'Tech Company',
          startDate: '2022-01-01',
          endDate: '2024-01-01',
          description: 'Developed and maintained web applications'
        }
      ],
      social: {
        github: 'https://github.com',
        linkedin: 'https://linkedin.com',
        twitter: 'https://twitter.com'
      }
    });
  };

  if (loading) {
    return <div className="about"><p>Loading...</p></div>;
  }

  return (
    <div className="about">
      <div className="about-header">
        <h1>About Me</h1>
      </div>

      {about && (
        <div className="about-content">
          <section className="bio-section">
            <p className="bio-text">{about.bio}</p>
            <p className="full-bio">{about.fullBio}</p>
          </section>

          {about.education && about.education.length > 0 && (
            <section className="education-section">
              <h2>Education</h2>
              <div className="education-list">
                {about.education.map((edu, index) => (
                  <div key={index} className="education-item">
                    <h3>{edu.degree} in {edu.field}</h3>
                    <p className="university">{edu.university}</p>
                    <p className="year">{edu.graduationYear}</p>
                    {edu.description && <p className="description">{edu.description}</p>}
                  </div>
                ))}
              </div>
            </section>
          )}

          {about.experience && about.experience.length > 0 && (
            <section className="experience-section">
              <h2>Experience</h2>
              <div className="experience-list">
                {about.experience.map((exp, index) => (
                  <div key={index} className="experience-item">
                    <h3>{exp.title}</h3>
                    <p className="company">{exp.company}</p>
                    <p className="period">
                      {new Date(exp.startDate).getFullYear()} - {new Date(exp.endDate).getFullYear()}
                    </p>
                    {exp.description && <p className="description">{exp.description}</p>}
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>
      )}
    </div>
  );
};

export default About;
