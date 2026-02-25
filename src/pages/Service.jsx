import React from "react";
import "./Service.css";
import {
  Leaf,
  Zap,
  Users,
  Settings,
  Target,
  BarChart,
  BookOpen,
  Briefcase,
  Globe,
} from "lucide-react";

const Service = () => {
  return (
    <div className="service-page">
      {/* Hero Section */}
      <section className="service-hero">
        <div className="service-hero-overlay"></div>
        <img
          src="/images/medium-shot-farmers-with-smartphone.jpg"
          alt="African people harvesting"
          className="service-hero-image"
        />
        <div className="service-hero-content">
          <p className="service-hero-subtitle">Home / Services</p>
          <h1 className="service-hero-title">
            Empowering Sustainable
            <br />
            Development Across Africa
          </h1>
          <p className="service-hero-description">
            From innovative project design to hands-on implementation, we
            deliver measurable impact with community at the heart.
          </p>
        </div>
      </section>

      {/* Core Services Section */}
      <section className="core-services">
        <div className="section-header">
          <h2>Core Services</h2>
          <p>End-to-End Support Across the Project Lifecycle</p>
        </div>

        <div className="core-services-grid">
          <div className="core-service-card">
            <div className="core-icon-wrapper">
              <Target size={28} color="#059669" />
            </div>
            <h3>Project Design & Feasibility Studies</h3>
            <p>
              Context-appropriate project design grounded in community realities
              and circular economy principles.
            </p>
          </div>
          <div className="core-service-card">
            <div className="core-icon-wrapper">
              <Settings size={28} color="#059669" />
            </div>
            <h3>Implementation Support</h3>
            <p>
              End-to-end project management, stakeholder coordination, and
              adaptive management.
            </p>
          </div>
          <div className="core-service-card">
            <div className="core-icon-wrapper">
              <Users size={28} color="#059669" />
            </div>
            <h3>Community Engagement & Mobilization</h3>
            <p>
              Culturally-informed strategies that ensure local ownership and
              long-term sustainability.
            </p>
          </div>
          <div className="core-service-card">
            <div className="core-icon-wrapper">
              <BarChart size={28} color="#059669" />
            </div>
            <h3>Monitoring, Evaluation & Learning</h3>
            <p>
              Results-focused M&E frameworks with real-time adaptation
              mechanisms.
            </p>
          </div>
          <div className="core-service-card">
            <div className="core-icon-wrapper">
              <BookOpen size={28} color="#059669" />
            </div>
            <h3>Capacity Building</h3>
            <p>
              Training and institutional strengthening for local partners and
              beneficiaries.
            </p>
          </div>
          <div className="core-service-card">
            <div className="core-icon-wrapper">
              <Briefcase size={28} color="#059669" />
            </div>
            <h3>Strategic Advisory</h3>
            <p>
              Policy analysis, market assessments, and investment facilitation
              for mission-aligned capital.
            </p>
          </div>
        </div>
      </section>

      {/* Where We Excel Section */}
      <section className="where-we-excel">
        <div className="section-header">
          <h2>Where We Excel</h2>
          <p>Deep Thematic and Sector Experience</p>
        </div>

        <div className="excel-grid">
          <div className="excel-card">
            <div className="excel-header">
              <Leaf size={24} color="#059669" />
              <h3>Agriculture & Food Systems</h3>
            </div>
            <ul>
              <li>
                Climate-smart agriculture implementation and farmer cooperative
                strengthening
              </li>
              <li>
                Agricultural value chain development with circular economy
                integration
              </li>
              <li>Smallholder finance and market linkage facilitation</li>
              <li>Post-harvest loss reduction and agro-processing solutions</li>
            </ul>
          </div>

          <div className="excel-card">
            <div className="excel-header">
              <Zap size={24} color="#eab308" />
              <h3>Renewable Energy & Clean Technology</h3>
            </div>
            <ul>
              <li>Mini-grid and off-grid solar project implementation</li>
              <li>Community energy planning and productive use strategies</li>
              <li>Social impact assessments and benefit-sharing frameworks</li>
              <li>Energy access monitoring and last-mile distribution</li>
            </ul>
          </div>

          <div className="excel-card">
            <div className="excel-header">
              <Users size={24} color="#3b82f6" />
              <h3>Youth Development & Employment</h3>
            </div>
            <ul>
              <li>
                Green economy skills training and entrepreneurship development
              </li>
              <li>
                Youth-led sustainability enterprises and cooperative models
              </li>
              <li>TVET curriculum development for circular economy sectors</li>
              <li>
                Youth employment programs tied to agriculture and renewable
                energy
              </li>
            </ul>
          </div>

          <div className="excel-card">
            <div className="excel-header">
              <Globe size={24} color="#f97316" />
              <h3>Cross-Cutting Expertise</h3>
            </div>
            <ul>
              <li>Circular economy and waste-to-value solutions</li>
              <li>Gender and social inclusion mainstreaming</li>
              <li>Climate adaptation and resilience building</li>
              <li>Public-private-community partnership facilitation</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="service-cta">
        <h2>Ready to Co-Design Your Next Initiative?</h2>
        <button className="btn btn-primary">Talk to Our Team</button>
      </section>
    </div>
  );
};

export default Service;
