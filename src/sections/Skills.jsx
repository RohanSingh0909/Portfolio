import React from 'react';
import './Skills.css';
import VillageStop from '../components/VillageStop';

const skillsData = {
    Languages: ['Dart', 'Python', 'Java', 'C', 'SQL', 'HTML/CSS'],
    Frameworks: ['Flutter', 'Firebase', 'React', 'MongoDB'],
    Tools: ['VS Code', 'AWS', 'Google Cloud', 'Android Studio', 'Git', 'Linux'],
    'Core Competencies': ['Sys Architecture', 'Leadership', 'Public Speaking', 'Problem Solving', 'Teamwork']
};

const Skills = () => {
    return (
        <VillageStop id="skills" title="Technical Arsenal" className="skills-section">
            <div className="skills-container">
                {Object.entries(skillsData).map(([category, skills]) => (
                    <div key={category} className="skills-category">
                        <h3 className="category-title">{category}</h3>
                        <div className="skills-list">
                            {skills.map(skill => (
                                <span key={skill} className="skill-item">{skill}</span>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </VillageStop>
    );
};

export default Skills;
