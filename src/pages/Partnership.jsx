import React from 'react';
import './Partnership.css';

const Partnership = () => {
    return (
        <div className="partnership-page">
            {/* Hero Section */}
            <section className="partnership-hero">
                <div className="partnership-hero-overlay"></div>
                <img
                    src="/images/dark-businesswoman-shaking-hands-with-male-colleague.jpg"
                    alt="Partnership handshake"
                    className="partnership-hero-image"
                />
                <div className="partnership-hero-content">
                    <p className="partnership-hero-subtitle">Home / Partnerships</p>
                    <h1 className="partnership-hero-title">Collaborate for<br />Lasting Change</h1>
                    <p className="partnership-hero-description">Join us in building sustainable partnerships that deliver real impact across West Africa.</p>
                </div>
            </section>

            {/* Content Section */}
            <div className="partnership-content-wrapper">
                <div className="partnership-section-header">
                    <h2>Why Partner With Us</h2>
                    <p>What Makes Impactvate a Trusted Implementation Partner</p>
                </div>

                <div className="why-partner-grid">
                    <div className="why-partner-card">
                        <h3>Local Expertise, Global Standards</h3>
                        <p>We understand the nuances of West African markets, regulatory environments, and community dynamics while delivering to international quality benchmarks.</p>
                    </div>
                    <div className="why-partner-card">
                        <h3>Implementation Focus</h3>
                        <p>We don't just write reports — we get things done. Our team has hands-on experience turning strategies into operational realities.</p>
                    </div>
                    <div className="why-partner-card">
                        <h3>Community-Centric Approach</h3>
                        <p>Our projects succeed because we invest in genuine stakeholder engagement, ensuring local ownership and long-term sustainability.</p>
                    </div>
                    <div className="why-partner-card">
                        <h3>Adaptive & Agile</h3>
                        <p>We excel in complex, dynamic environments where flexibility and problem-solving are essential.</p>
                    </div>
                </div>

                <div className="value-proposition-section">
                    <div className="value-prop-content">
                        <h2>Our Value Proposition</h2>
                        <p>For <strong>international development agencies and multilaterals</strong>, we provide trusted local implementation capacity with accountability systems you can rely on.</p>
                        <p>For <strong>private sector partners</strong>, we de-risk community-facing investments and ensure social license to operate.</p>
                        <p>For <strong>funders and impact investors</strong>, we turn commitments into measurable outcomes.</p>
                    </div>

                    <div className="who-we-work-with-card">
                        <h3>Who We Work With</h3>
                        <ul>
                            <li>Development agencies & multilaterals</li>
                            <li>Foundations & philanthropic funds</li>
                            <li>Impact and blended finance investors</li>
                            <li>Private sector companies & project developers</li>
                        </ul>
                    </div>
                </div>

                {/* Explore a Partnership Section */}
                <div className="explore-partnership-section">
                    <div className="explore-content">
                        <h2>Let's Explore a Partnership</h2>
                        <p>Share your priorities, and we'll work with you to shape a partnership model that fits your objectives and context.</p>
                    </div>

                    <div className="explore-contact-card">
                        <h3>Impactvate Solutions</h3>
                        <div className="contact-details">
                            <p>Accra, Ghana</p>
                            <p>Email: <a href="mailto:info@impactvate.com">info@impactvate.com</a></p>
                            <p>Phone: <a href="tel:+233248535282">+233 24 853 5282</a></p>
                            <p>LinkedIn: <a href="#">Impactvate Solutions</a></p>
                        </div>
                        <button className="btn-contact-team">Contact Our Team</button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Partnership;
