import React from 'react';
import './Contact.css';
import SectionWrapper from '../components/SectionWrapper';

const Contact = () => {
    return (
        <SectionWrapper id="contact" className="contact-section">
            <div className="contact-container">
                <h2 className="contact-title">Ready to Build?</h2>
                <p className="contact-message">
                    I bridge the gap between grassroots realities and scalable systems.
                    If you're looking for an engineer who takes ownership, understands the stakes, and executes with precision—let's talk.
                </p>
                <a href="mailto:therohansingh09@outlook.com" className="btn btn-primary contact-btn">Start a Conversation</a>
            </div>
        </SectionWrapper>
    );
};

export default Contact;
