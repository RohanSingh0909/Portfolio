import React from 'react';
import './VillageStop.css';

const VillageStop = ({ id, title, children, className = '' }) => {
    return (
        <section id={id} className={`village-stop ${className}`}>
            <div className="stop-marker">
                <div className="sign-post">
                    <div className="sign-board">{title}</div>
                    <div className="post"></div>
                </div>
            </div>
            <div className="container stop-content">
                {children}
            </div>
        </section>
    );
};

export default VillageStop;
