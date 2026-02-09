import React from 'react';
import './Work.css';
import VillageStop from '../components/VillageStop';

const projects = [
    {
        title: 'AfterHours',
        role: 'Intern - Devourix',
        description: 'Cross-platform Flutter application for Devourix.',
        tech: ['Flutter', 'CI/CD', 'API Integration'],
        problem: 'London’s nightlife is vibrant yet socially fragmented, creating a need for a platform where people can connect, make friends, and discover places they feel comfortable staying.',
        approach: 'Architected scalable UI, optimized performance with efficient state management, and set up CI-ready pipelines.',
        impact: 'Helped over 10,000+ people interact, build relationships, and find communities where they belong, resulting in a 4.5★ Play Store rating.'
        /*title: 'NyayaConnect',
        role: 'Lead Architect',
        description: 'A unified role-based legal platform bridging citizens with legal services.',
        tech: ['Flutter', 'Firebase', 'OpenAI API', 'Indian Kanoon API', 'Agora', 'Razorpay'],
        problem: 'Legal access in India is fragmented and complex, leaving the general public struggling to find and connect with reliable legal professionals.',
        approach: 'Built a streamlined ecosystem with case tracking, AI-powered legal guidance, and seamless video consultations.',
        impact: 'Democratized legal access with multilingual support and instant connectivity.'*/
    },
    {
        title: 'NyayaConnect',
        role: 'Lead Architect',
        description: 'A unified role-based legal platform bridging citizens with legal services.',
        tech: ['Flutter', 'Firebase', 'OpenAI API', 'Indian Kanoon API', 'Agora', 'Razorpay'],
        problem: 'Legal access in India is fragmented and complex, leaving the general public struggling to find and connect with reliable legal professionals.',
        approach: 'Built a streamlined ecosystem with case tracking, AI-powered legal guidance, and seamless video consultations.',
        impact: 'Democratized legal access with multilingual support and instant connectivity.'
        /*title: 'Automatic Number Plate Recognition (ANPR)',
        role: 'Computer Vision Engineer',
        description: 'High-accuracy vehicle tracking system for automated surveillance.',
        tech: ['Python', 'YOLOv8', 'SORT', 'EasyOCR'],
        problem: 'Most surveillance systems fail to maintain consistent accuracy in real-world conditions such as low light, occlusions, dynamic backgrounds, and high-density crowds, limiting their reliability and effectiveness.',
        approach: 'Integrated YOLOv8 for detection and SORT for multi-object tracking, optimizing text extraction with EasyOCR.',
        impact: 'Achieved 92-95% plate read accuracy on test footage, enabling reliable automated monitoring.'*/
    },
    {
        title: 'Automatic Number Plate Recognition (ANPR)',
        role: 'Computer Vision Engineer',
        description: 'High-accuracy vehicle tracking system for automated surveillance.',
        tech: ['Python', 'YOLOv8', 'SORT', 'EasyOCR'],
        problem: 'Most surveillance systems fail to maintain consistent accuracy in real-world conditions such as low light, occlusions, dynamic backgrounds, and high-density crowds, limiting their reliability and effectiveness.',
        approach: 'Integrated YOLOv8 for detection and SORT for multi-object tracking, optimizing text extraction with EasyOCR.',
        impact: 'Achieved 92-95% plate read accuracy on test footage, enabling reliable automated monitoring.'
        /*title: 'AfterHours',
        role: 'Intern - Devourix',
        description: 'Cross-platform Flutter application for Devourix.',
        tech: ['Flutter', 'CI/CD', 'API Integration'],
        problem: 'London’s nightlife is vibrant yet socially fragmented, creating a need for a platform where people can connect, make friends, and discover places they feel comfortable staying.',
        approach: 'Architected scalable UI, optimized performance with efficient state management, and set up CI-ready pipelines.',
        impact: 'Helped over 10,000+ people interact, build relationships, and find communities where they belong, resulting in a 4.5★ Play Store rating.'*/
    }
];

const Work = () => {
    return (
        <VillageStop id="work" title="Featured Work" className="work-section">
            <div className="projects-grid">
                {projects.map((project, index) => (
                    <div key={index} className="project-card glass-panel">
                        <h3 className="project-title">{project.title}</h3>
                        <p className="project-role">{project.role}</p>
                        <p className="project-desc">{project.description}</p>

                        <div className="project-details">
                            <div className="detail-item">
                                <strong>Problem:</strong> {project.problem}
                            </div>
                            <div className="detail-item">
                                <strong>Approach:</strong> {project.approach}
                            </div>
                            <div className="detail-item">
                                <strong>Impact:</strong> {project.impact}
                            </div>
                        </div>

                        <div className="tech-stack">
                            {project.tech.map(tech => (
                                <span key={tech} className="tech-tag">{tech}</span>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </VillageStop>
    );
};

export default Work;
