import React from 'react';
import './Hero.css';

const Hero = () => {
    return (
        <section className="hero-section">
            <div className="container hero-content">
                <div className="hero-text">
                    <h2 className="hero-label">Generalist. Builder. Leader.</h2>
                    <h1 className="hero-title">
                        Building systems for scale.<br />
                        <span className="hero-highlight">Rooted in reality.</span>
                    </h1>
                    <p className="hero-description">
                        From organizing grassroots movements to architecting scalable software.
                        I bridge the gap between human complexity and technical precision.
                    </p>
                    <div className="hero-actions">
                        <a href="#work" className="btn btn-primary">Featured Work</a>
                        <a href="#about" className="btn btn-outline">My Story</a>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
