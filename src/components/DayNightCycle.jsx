import React, { useEffect, useRef, useState } from 'react';
import './DayNightCycle.css';

const DayNightCycle = () => {
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        const handleScroll = () => {
            const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
            const scrollPos = window.scrollY;
            const scrollProgress = Math.min(Math.max(scrollPos / totalHeight, 0), 1);
            setProgress(scrollProgress);

            // Update Global Variables for smooth transitions
            const body = document.body;

            // Sky Color Interpolation
            // 0% (Morning): #87CEEB (Sky Blue)
            // 50% (Afternoon/Sunset): #f97316 (Orange/Pink)
            // 100% (Night): #0f172a (Deep Indigo)

            let r, g, b;

            if (scrollProgress < 0.5) {
                // Morning to Afternoon (Blue -> Orange)
                const p = scrollProgress * 2; // Normalize 0-0.5 to 0-1
                r = Math.round(135 + (249 - 135) * p);
                g = Math.round(206 + (115 - 206) * p);
                b = Math.round(235 + (22 - 235) * p);
            } else {
                // Afternoon to Night (Orange -> Dark Indigo)
                const p = (scrollProgress - 0.5) * 2; // Normalize 0.5-1 to 0-1
                r = Math.round(249 + (15 - 249) * p);
                g = Math.round(115 + (23 - 115) * p);
                b = Math.round(22 + (42 - 22) * p);
            }

            body.style.setProperty('--bg-sky', `rgb(${r}, ${g}, ${b})`);

            // Toggle Night Mode Class for text clarity
            if (scrollProgress > 0.6) {
                body.classList.add('night-mode');
            } else {
                body.classList.remove('night-mode');
            }

            // Sun Movement: Rises then sets
            const sunY = 10 + (scrollProgress * 120); // 10% -> 130% (Goes below horizon)
            body.style.setProperty('--sun-pos-y', `${sunY}%`);

            // Cloud Opacity (Day only)
            const cloudOpacity = Math.max(0, 1 - scrollProgress * 2.5);
            body.style.setProperty('--cloud-opacity', cloudOpacity);

            // Star & Moon Opacity
            const nightOpacity = Math.max(0, (scrollProgress - 0.6) * 2.5); // Starts appearing after 60%
            body.style.setProperty('--star-opacity', nightOpacity);
            body.style.setProperty('--moon-opacity', nightOpacity);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <div className="day-night-scene">
            {/* Celestial Bodies */}
            <div className="sun-moon-container">
                <div className="sun"></div>
                <div className="moon" style={{ opacity: 'var(--moon-opacity)' }}></div>
            </div>

            {/* Clouds (Day only) */}
            <div className="clouds-container" style={{ opacity: 'var(--cloud-opacity)' }}>
                <div className="cloud c1"></div>
                <div className="cloud c2"></div>
                <div className="cloud c3"></div>
            </div>

            {/* Stars */}
            <div className="stars" style={{ opacity: 'var(--star-opacity)' }}>
                <div className="star s1"></div>
                <div className="star s2"></div>
                <div className="star s3"></div>
                <div className="star s4"></div>
                <div className="star s5"></div>
                <div className="star s6"></div>

                {/* Constellation: Big Dipper */}
                <div className="constellation big-dipper">
                    <svg className="constellation-lines" viewBox="0 0 200 100">
                        <polyline points="20,40 50,50 80,45 110,55 110,80 140,85 140,60 110,55" />
                        <circle cx="20" cy="40" r="2" fill="white" />
                        <circle cx="50" cy="50" r="2" fill="white" />
                        <circle cx="80" cy="45" r="2" fill="white" />
                        <circle cx="110" cy="55" r="2" fill="white" />
                        <circle cx="110" cy="80" r="2" fill="white" />
                        <circle cx="140" cy="85" r="2" fill="white" />
                        <circle cx="140" cy="60" r="2" fill="white" />
                    </svg>
                </div>
            </div>

            {/* Landscape Layers */}
            <div className="landscape" style={{ transform: `translateY(${progress * 100}px)` }}>
                <div className="mountain-range"></div>
                <div className="village-silhouette"></div>
            </div>

            {/* Fireflies (Night only) */}
            <div className="fireflies" style={{ opacity: 'var(--star-opacity)' }}>
                <div className="firefly f1"></div>
                <div className="firefly f2"></div>
                <div className="firefly f3"></div>
            </div>
        </div>
    );
};

export default DayNightCycle;
