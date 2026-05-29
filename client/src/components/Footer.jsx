import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, Mail, Phone, MapPin, Instagram, Twitter, Facebook } from 'lucide-react';
import './Footer.css';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="container footer-container">
                <div className="footer-brand">
                    <Link to="/" className="footer-logo">
                        <img src="/akshaya-patra-logo.jpg" alt="Akshaya Patra Logo" style={{ height: '28px', width: 'auto', objectFit: 'contain' }} />
                        <span>Akshaya Patra</span>
                    </Link>
                    <p className="footer-description">
                        A smart food donation platform connecting surplus food to NGOs, shelters, and volunteers. Let's ensure no one goes to bed hungry.
                    </p>
                    <div className="social-links">
                        <a href="#" className="social-icon" aria-label="Facebook"><Facebook size={20} /></a>
                        <a href="#" className="social-icon" aria-label="Twitter"><Twitter size={20} /></a>
                        <a href="#" className="social-icon" aria-label="Instagram"><Instagram size={20} /></a>
                    </div>
                </div>

                <div className="footer-links-group">
                    <div className="footer-col">
                        <h3 className="footer-title">Quick Links</h3>
                        <ul className="footer-links">
                            <li><Link to="/">Home</Link></li>
                            <li><Link to="/donor">Donate Food</Link></li>
                            <li><Link to="/ngo">Find Food</Link></li>
                            <li><Link to="/volunteer">Volunteer</Link></li>
                        </ul>
                    </div>

                    <div className="footer-col">
                        <h3 className="footer-title">Contact Us</h3>
                        <ul className="footer-contact">
                            <li>
                                <MapPin size={16} className="contact-icon" />
                                <span>HITECH City, Telangana, India</span>
                            </li>
                            <li>
                                <Phone size={16} className="contact-icon" />
                                <span>+91 98765 43210</span>
                            </li>
                            <li>
                                <Mail size={16} className="contact-icon" />
                                <span>hello@akshayapatra.org</span>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>

            <div className="footer-bottom">
                <div className="container footer-bottom-container">
                    <p>&copy; {new Date().getFullYear()} Akshaya Patra. All rights reserved.</p>
                    <div className="footer-bottom-links">
                        <Link to="#">Privacy Policy</Link>
                        <Link to="#">Terms of Service</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
