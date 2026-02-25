import React, { useState } from "react";
import { Outlet, Link } from "react-router-dom";
import {
  Menu,
  X,
  MessageSquareQuote,
  Linkedin,
  Facebook,
  Instagram,
} from "lucide-react";
import ChatWidget from "./ChatWidget";

/* Logo image from public/images */
const LogoIcon = () => (
  <img
    src="/images/impact_logo-removebg-preview.png"
    alt="Impactvate Solutions"
    className="nav-logo-img"
    width={40}
    height="auto"
  />
);

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <nav className="navbar">
      <div className="nav-container">
        <Link to="/" className="nav-logo-link">
          <LogoIcon />
          <span className="nav-logo-text">Impactvate Solutions</span>
        </Link>

        <div className="menu-icon" onClick={toggleMenu}>
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </div>

        <div className={`nav-right ${isOpen ? "active" : ""}`}>
          <ul className="nav-menu">
            <li className="nav-item">
              <Link to="/about" className="nav-links" onClick={toggleMenu}>
                About Us
              </Link>
            </li>
            <li className="nav-item">
              <Link to="/service" className="nav-links" onClick={toggleMenu}>
                Services
              </Link>
            </li>
            <li className="nav-item">
              <Link to="/news" className="nav-links" onClick={toggleMenu}>
                News
              </Link>
            </li>
            <li className="nav-item">
              <Link
                to="/partnership"
                className="nav-links"
                onClick={toggleMenu}
              >
                Partnerships
              </Link>
            </li>
            <li className="nav-item">
              <Link to="/contact" className="nav-links" onClick={toggleMenu}>
                Contact
              </Link>
            </li>
          </ul>
          <Link
            to="/partnership"
            className="btn-nav-partner"
            onClick={toggleMenu}
          >
            Partner With Us
          </Link>
        </div>
      </div>
    </nav>
  );
};

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-shape"></div>

      <div className="footer-container">
        <div className="footer-section">
          <h4>Impactvate Solutions</h4>
          <p>
            Bridging the execution gap in Africa's development ecosystem through
            sustainable, community-driven projects.
          </p>
          <div className="footer-socials">
            <a href="#" className="footer-social-link" aria-label="LinkedIn">
              <Linkedin size={20} />
            </a>
            <a href="#" className="footer-social-link" aria-label="Facebook">
              <Facebook size={20} />
            </a>
            <a href="#" className="footer-social-link" aria-label="Instagram">
              <Instagram size={20} />
            </a>
          </div>
        </div>

        <div className="footer-section">
          <h4>Navigation</h4>
          <ul className="footer-nav-list">
            <li>
              <Link to="/" className="footer-nav-link">
                Home
              </Link>
            </li>
            <li>
              <Link to="/about" className="footer-nav-link">
                About Us
              </Link>
            </li>
            <li>
              <Link to="/service" className="footer-nav-link">
                Services
              </Link>
            </li>
            <li>
              <Link to="/news" className="footer-nav-link">
                News
              </Link>
            </li>
            <li>
              <Link to="/partnership" className="footer-nav-link">
                Partnerships
              </Link>
            </li>
            <li>
              <Link to="/contact" className="footer-nav-link">
                Contact
              </Link>
            </li>
          </ul>
        </div>

        <div className="footer-section">
          <h4>Contact</h4>
          <div className="footer-contact-info">
            <span>Accra, Ghana</span>
            <span>info@impactvate.com</span>
            <span>+233 24 853 5282</span>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>
          &copy; {new Date().getFullYear()} Impactvate Solutions. All rights
          reserved.
        </p>
        <Link to="/privacy-policy" className="footer-nav-link">
          Privacy Policy
        </Link>
      </div>

      <ChatWidget />
    </footer>
  );
};

const Layout = () => {
  return (
    <div className="app-container">
      <Navbar />
      <main className="main-content">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};

export default Layout;
