import React from 'react';
import './Home.css';
import { Globe, Wrench, Heart, Settings } from 'lucide-react';

const Home = () => {
    return (
        <div className="home">
            {/* Hero Section */}
            <section className="hero">
                <div className="hero-overlay"></div>
                <img
                    src="/images/photorealistic-view-african-people-harvesting-vegetables-grains.jpg"
                    alt="African people harvesting"
                    className="hero-image"
                />
                <div className="hero-content">
                    <p className="hero-subtitle">BRIDGING THE EXECUTION GAP IN AFRICA'S DEVELOPMENT ECOSYSTEM</p>
                    <h1 className="hero-title">We Turn Development Strategies Into Measurable Impact</h1>
                    <p className="hero-description">We design and execute sustainable projects that empower communities and deliver real results.</p>
                    <div className="hero-buttons">
                        <button className="btn btn-primary">Partner With Us</button>
                        <button className="btn btn-white">Explore Our Work</button>
                    </div>
                </div>
            </section>

            {/* What We Do Section */}
            <section className="what-we-do">
                <div className="section-header">
                    <h2>What We Do</h2>
                    <p>Driving Sustainable Change Across West Africa</p>
                </div>

                <div className="services-grid">
                    <div className="service-card">
                        <h3>Project Design & Feasibility</h3>
                        <p>Structuring bankable, impact-focused initiatives.</p>
                    </div>
                    <div className="service-card">
                        <h3>Implementation Support</h3>
                        <p>Translating strategy into on-the-ground delivery.</p>
                    </div>
                    <div className="service-card">
                        <h3>Community Engagement</h3>
                        <p>Building local partnerships for ownership and sustainability.</p>
                    </div>
                    <div className="service-card">
                        <h3>Monitoring & Evaluation</h3>
                        <p>Measuring what matters so every project delivers impact.</p>
                    </div>
                    <div className="service-card">
                        <h3>Capacity Building</h3>
                        <p>Strengthening systems and teams for lasting results.</p>
                    </div>
                    <div className="service-card">
                        <h3>Strategic Advisory</h3>
                        <p>Guiding investors, donors, and governments with local insight.</p>
                    </div>
                </div>
            </section>

            {/* Why Impactvate Section */}
            <section className="why-impactvate">
                <div className="section-header light-text">
                    <h2>Why Impactvate?</h2>
                    <p>Local Expertise. Global Standards. Proven Execution.</p>
                </div>

                <div className="features-grid">
                    <div className="feature-item">
                        <div className="feature-icon-wrapper blue-icon">
                            <Globe size={24} color="#3b82f6" />
                        </div>
                        <h3>West African Insight</h3>
                        <p>Deep understanding of local markets and systems.</p>
                    </div>
                    <div className="feature-item">
                        <div className="feature-icon-wrapper orange-icon">
                            <Wrench size={24} color="#f97316" />
                        </div>
                        <h3>Hands-On Execution</h3>
                        <p>From strategy to delivery, we stay embedded on the ground.</p>
                    </div>
                    <div className="feature-item">
                        <div className="feature-icon-wrapper yellow-icon">
                            <Heart size={24} color="#eab308" />
                        </div>
                        <h3>Community Focused</h3>
                        <p>Empowering local ownership for enduring impact.</p>
                    </div>
                    <div className="feature-item">
                        <div className="feature-icon-wrapper gray-icon">
                            <Settings size={24} color="#6b7280" />
                        </div>
                        <h3>Adaptive & Agile</h3>
                        <p>Flexible, data-informed delivery tailored to real conditions.</p>
                    </div>
                </div>
            </section>

            {/* Call to Action Banner */}
            <section className="cta-banner">
                <h2>Ready to Create Lasting Impact?</h2>
                <button className="btn btn-primary">Get Started</button>
            </section>
        </div>
    );
};

export default Home;
