import React from 'react';
import './Footer.css';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="container footer-content">
                <div className="footer-left">
                    <p className="copyright">© 2026 Rohan Singh. All rights reserved.</p>
                    <p className="tagline">Rooted in the grassroots. Built for scale.</p>
                </div>

                <div className="footer-links">
                    <a href="mailto:therohansingh09@outlook.com" target="_blank" rel="noopener noreferrer">Email</a>
                    <a href="https://www.linkedin.com/in/rohan-singh-10bb401a4/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
                    <a href="https://github.com/RohanSingh0909" target="_blank" rel="noopener noreferrer">GitHub</a>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
