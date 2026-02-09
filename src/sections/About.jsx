import React from 'react';
import './About.css';
import VillageStop from '../components/VillageStop';

const About = () => {
    return (
        <VillageStop id="about" title="The Journey" className="about-section">
            <div className="about-content">
                <div className="narrative">
                    <p>
                        Impact starts at the grassroots. My journey began organizing community initiatives in Patna, where I learned that real problems require <span className="highlight">empathy and execution</span>, not just ideas.
                    </p>
                    <p>
                        This foundation led me to high-stakes leadership roles, including managing large-scale political campaigns for the <span className="highlight">Bihar Legislative Assembly Elections (2020 & 2025)</span>. Leading teams of over 1,000 people taught me how to build systems that work under pressure, manage complex logistics, and drive results at scale.
                    </p>
                    <p>
                        Today, I channel that operational depth into <span className="highlight">Software Engineering</span>. Whether architecting cross-platform apps or optimizing AI pipelines, I build technology with the same principles: reliability, scalability, and a relentless focus on the user.
                    </p>
                </div>
            </div>
        </VillageStop>
    );
};

export default About;
