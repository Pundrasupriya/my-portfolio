import React from 'react';
import './SkillCard.css';

const SkillCard = ({ skill }) => {
  const proficiencyPercentage = {
    beginner: 25,
    intermediate: 50,
    advanced: 75,
    expert: 100
  };

  return (
    <div className="skill-card">
      <div className="skill-header">
        <h3>{skill.name}</h3>
        <span className="skill-category">{skill.category}</span>
      </div>
      
      <div className="skill-proficiency">
        <div className="proficiency-bar">
          <div 
            className="proficiency-fill"
            style={{ width: `${proficiencyPercentage[skill.proficiency]}%` }}
          ></div>
        </div>
        <span className="proficiency-label">{skill.proficiency}</span>
      </div>

      {skill.yearsOfExperience && (
        <p className="years-exp">{skill.yearsOfExperience} years of experience</p>
      )}

      {skill.description && (
        <p className="skill-description">{skill.description}</p>
      )}
    </div>
  );
};

export default SkillCard;
