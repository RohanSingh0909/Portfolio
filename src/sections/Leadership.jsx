import React from 'react';
import './Leadership.css';
import VillageStop from '../components/VillageStop';

const Leadership = () => {
    return (
        <VillageStop id="leadership" title="Leadership at Scale" className="leadership-section">

            <div className="election-highlight">
                <div className="highlight-content">
                    <h3 className="highlight-title">Bihar Legislative Assembly Elections</h3>
                    <p className="highlight-subtitle">2020 & 2025 | Campaign Management & Strategy</p>

                    <div className="metric-grid">
                        <div className="metric">
                            <span className="metric-val">1,000+</span>
                            <span className="metric-label">Team Size Led</span>
                        </div>
                        <div className="metric">
                            <span className="metric-val">2</span>
                            <span className="metric-label">Election Cycles</span>
                        </div>
                        <div className="metric">
                            <span className="metric-val">High</span>
                            <span className="metric-label">Public Stakes</span>
                        </div>
                    </div>

                    <p className="highlight-description">
                        Managed high-stakes, real-world systems where failure is public and accountability is absolute.
                        Orchestrated large-scale political campaigns and rallies, taking ownership of:
                    </p>

                    <ul className="highlight-details">
                        <li><strong>Narrative Strategy:</strong> Crafted messaging that resonated with core public issues.</li>
                        <li><strong>Human Resource Planning:</strong> Aligned and managed a workforce of over 1,000 active contributors.</li>
                        <li><strong>Budget Ownership:</strong> Strategic allocation and financial accountability for campaign operations.</li>
                        <li><strong>Crisis Coordination:</strong> Liaised with administration to ensure free and fair electoral processes.</li>
                    </ul>
                </div>
            </div>

            <div className="secondary-leadership">
                <h3 className="section-subtitle">Operations & Impact</h3>
                <div className="leadership-grid">
                    <div className="leadership-card">
                        <h4>SMVIT DEBSOC</h4>
                        <span className="role-tag">Operations Lead & Convener</span>
                        <p>
                            Spearheaded the launch of the Parliamentary Debate Competition with 130+ global participants.
                            Managed a ₹40,000 budget, led cross-functional PR execution, and directed technical operations.
                        </p>
                    </div>

                    <div className="leadership-card">
                        <h4>Debating Achievements</h4>
                        <span className="role-tag">Speaker & Adjudicator</span>
                        <p>
                            Advanced to the <strong>Open Break</strong> at BITS Goa (Top 1% speakers).
                            Secured <strong>Novice Break</strong> at Ramaiah College of Law (Top 5%).
                            Awarded <strong>Best Speaker</strong> in Intra-College Debate (2023).
                        </p>
                    </div>

                    <div className="leadership-card">
                        <h4>Social Responsibility</h4>
                        <span className="role-tag">Community Leader</span>
                        <p>
                            <strong>Covid-19 Response:</strong> Organized a 24x7 district-wide voluntary ambulanceservice during the pandemic.
                            <br />
                            <strong>Campaigns:</strong> Led Anti-Ragging and Climate Control initiatives across Patna.
                        </p>
                    </div>
                </div>
            </div>
        </VillageStop>
    );
};

export default Leadership;
