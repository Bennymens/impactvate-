import React from 'react';
import './ContactUs.css';
import { Linkedin, Twitter, Facebook, Instagram } from 'lucide-react';

const countriesData = [
    { name: 'Ghana', code: '+233' },
    { name: 'Nigeria', code: '+234' },
    { name: 'Kenya', code: '+254' },
    { name: 'South Africa', code: '+27' },
    { name: 'Rwanda', code: '+250' },
    { name: 'Uganda', code: '+256' },
    { name: 'Tanzania', code: '+255' },
    { name: 'Senegal', code: '+221' },
    { name: 'Ivory Coast', code: '+225' },
    { name: 'Liberia', code: '+231' },
    { name: 'Sierra Leone', code: '+232' },
    { name: 'United States', code: '+1' },
    { name: 'United Kingdom', code: '+44' },
    { name: 'Canada', code: '+1' },
    { name: 'Other', code: '' }
];

const ContactUs = () => {
    return (
        <div className="contact-page-container">
            <div className="contact-content-wrapper">

                {/* Form Section */}
                <div className="contact-form-card">
                    <div className="contact-form-header">
                        <h2>Contact Us</h2>
                        <p>Tell us a bit about your initiative, and we'll follow up with next steps within 2-3 business days.</p>
                    </div>

                    <form className="contact-form">
                        <div className="form-row">
                            <div className="form-group">
                                <label>Full Name</label>
                                <input type="text" placeholder="Your name" />
                            </div>
                            <div className="form-group">
                                <label>Email Address</label>
                                <input type="email" placeholder="name@example.com" />
                            </div>
                        </div>

                        <div className="form-row">
                            <div className="form-group">
                                <label>Organisation</label>
                                <input type="text" placeholder="Organisation name" />
                            </div>
                            <div className="form-group">
                                <label>Country</label>
                                <select defaultValue="">
                                    <option value="" disabled>Select your country</option>
                                    {countriesData.map((country, index) => (
                                        <option key={index} value={country.name.toLowerCase()}>{country.name}</option>
                                    ))}
                                </select>
                            </div>
                        </div>

                        <div className="form-row form-row-phone">
                            <div className="form-group phone-group">
                                <label>Phone Number</label>
                                <div className="phone-input-wrapper">
                                    <select className="country-code" defaultValue="+233">
                                        {Array.from(new Set(countriesData.filter(c => c.code).map(c => c.code))).sort().map((code, index) => (
                                            <option key={index} value={code}>{code}</option>
                                        ))}
                                    </select>
                                    <input type="tel" placeholder="Phone number" />
                                </div>
                            </div>
                        </div>

                        <div className="form-group">
                            <label>How can we help?</label>
                            <select defaultValue="">
                                <option value="" disabled>Select an option</option>
                                <option value="project-design">Project Design</option>
                                <option value="implementation">Implementation Support</option>
                                <option value="advisory">Strategic Advisory</option>
                                <option value="other">Other</option>
                            </select>
                        </div>

                        <div className="form-group">
                            <label>Tell us more</label>
                            <textarea
                                rows="4"
                                placeholder="Share any context, timelines, and what success looks like."
                            ></textarea>
                        </div>

                        <button type="submit" className="submit-btn">Send Message</button>
                    </form>
                </div>

                {/* Info Section */}
                <div className="contact-info-card">
                    <h2 className="info-title">Impactvate Solutions</h2>
                    <p className="info-desc">Based in Accra, Ghana, working with partners across West Africa and beyond.</p>

                    <div className="info-item">
                        <h3>Email</h3>
                        <a href="mailto:info@impactvate.com" className="info-link">info@impactvate.com</a>
                    </div>

                    <div className="info-item">
                        <h3>Phone</h3>
                        <p>+233 24 853 5282</p>
                    </div>

                    <div className="info-item">
                        <h3>Office</h3>
                        <p>Accra, Ghana</p>
                    </div>

                    <div className="info-socials">
                        <h3>Connect</h3>
                        <div className="social-icons">
                            <a href="#" className="social-icon"><Linkedin size={20} /></a>
                            <a href="#" className="social-icon"><Twitter size={20} /></a>
                            <a href="#" className="social-icon"><Facebook size={20} /></a>
                            <a href="#" className="social-icon"><Instagram size={20} /></a>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default ContactUs;
