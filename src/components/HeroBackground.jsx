import React, { useEffect, useState } from 'react';
import './HeroBackground.css';

const HeroBackground = () => {
    const [scrollY, setScrollY] = useState(0);

    useEffect(() => {
        const handleScroll = () => {
            setScrollY(window.scrollY);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <div className="hero-scene">
            {/* Sky Layer - Slowest */}
            <div
                className="layer sky-layer"
                style={{ transform: `translateY(${scrollY * 0.1}px)` }}
            >
                <div className="cloud cloud-1"></div>
                <div className="cloud cloud-2"></div>
                <div className="cloud cloud-3"></div>
                <div className="sun"></div>
            </div>

            {/* Mountains Layer - Medium Speed */}
            <div
                className="layer mountain-layer"
                style={{ transform: `translateY(${scrollY * 0.3}px)` }}
            >
                <div className="mountain mountain-1"></div>
                <div className="mountain mountain-2"></div>
                <div className="mountain mountain-3"></div>
            </div>

            {/* Village Layer - Faster */}
            <div
                className="layer village-layer"
                style={{ transform: `translateY(${scrollY * 0.5}px)` }}
            >
                <div className="house house-1">
                    <div className="roof"></div>
                    <div className="body"></div>
                    <div className="window"></div>
                </div>
                <div className="house house-2">
                    <div className="roof"></div>
                    <div className="body"></div>
                </div>
                <div className="tree tree-1"></div>
                <div className="tree tree-2"></div>
                <div className="path"></div>
            </div>

            {/* Foreground Mist */}
            <div className="layer mist-layer"></div>
        </div>
    );
};

export default HeroBackground;
