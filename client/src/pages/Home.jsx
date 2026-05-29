import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Heart, MapPin, Truck, AlertCircle, ArrowRight } from 'lucide-react';
import Button from '../components/ui/Button';
import Card, { CardBody } from '../components/ui/Card';
import FadeIn from '../components/ui/FadeIn';
import heroImage from '../assets/images/hero_food_donation.png'; // Will adjust path/extension after generation
import './Home.css';

const StatCounter = ({ end, label, suffix = '' }) => {
    const [count, setCount] = useState(0);

    useEffect(() => {
        let startTime = null;
        const duration = 2000; // 2 seconds

        const animate = (timestamp) => {
            if (!startTime) startTime = timestamp;
            const progress = timestamp - startTime;
            const percentage = Math.min(progress / duration, 1);

            // Easing function: easeOutQuart
            const easeOut = 1 - Math.pow(1 - percentage, 4);
            setCount(Math.floor(easeOut * end));

            if (percentage < 1) {
                requestAnimationFrame(animate);
            }
        };

        requestAnimationFrame(animate);
    }, [end]);

    return (
        <div className="stat-counter">
            <div className="stat-number">{count.toLocaleString()}{suffix}</div>
            <div className="stat-label">{label}</div>
        </div>
    );
};

const Home = () => {
    return (
        <div className="home-page page-fade-enter-active">
            {/* Hero Section */}
            <section className="hero-section">
                <div className="container hero-container">
                    <FadeIn className="hero-content" delay={0.1}>

                        <h1 className="hero-title">
                            Share Food, <span className="highlight-text">Spread Hope</span>
                        </h1>
                        <p className="hero-subtitle">
                            Connect surplus food from restaurants and individuals to NGOs, shelters, and volunteers. Empowering communities to ensure no one goes to bed hungry.
                        </p>
                        <div className="hero-actions">
                            <Link to="/donor">
                                <Button size="lg" className="hero-btn">Donate Food</Button>
                            </Link>
                            <Link to="/ngo">
                                <Button variant="outline" size="lg" className="hero-btn">Find Food</Button>
                            </Link>
                        </div>
                    </FadeIn>

                    <FadeIn className="hero-image-wrapper" delay={0.3}>
                        {/* The generated image will go here */}
                        <div className="hero-image-placeholder">
                            <img src={heroImage} alt="Volunteers donating food" className="hero-img" onError={(e) => { e.target.style.display = 'none'; e.target.parentElement.classList.add('fallback-img') }} />
                            <div className="floating-card top-right">
                                <Heart className="float-icon text-primary" fill="currentColor" />
                                <span>50+ Meals Saved Today</span>
                            </div>
                        </div>
                    </FadeIn>
                </div>
            </section>

            {/* Impact Statistics */}
            <section className="stats-section section">
                <div className="container">
                    <FadeIn delay={0.2}>
                        <div className="stats-grid">
                            <Card className="stat-card">
                                <CardBody><StatCounter end={12500} label="Meals Donated" suffix="+" /></CardBody>
                            </Card>
                            <Card className="stat-card">
                                <CardBody><StatCounter end={3400} label="Food Saved (kg)" /></CardBody>
                            </Card>
                            <Card className="stat-card">
                                <CardBody><StatCounter end={150} label="Partner NGOs" suffix="+" /></CardBody>
                            </Card>
                            <Card className="stat-card">
                                <CardBody><StatCounter end={850} label="Active Volunteers" /></CardBody>
                            </Card>
                        </div>
                    </FadeIn>
                </div>
            </section>

            {/* Features / How It Works */}
            <section className="features-section section">
                <div className="container">
                    <div className="section-header text-center">
                        <h2>How Akshaya Patra Works</h2>
                        <p className="section-description">A seamless process to ensure surplus food reaches the right people at the right time.</p>
                    </div>

                    <div className="features-grid">
                        <FadeIn delay={0.1}>
                            <Card hoverable className="feature-card">
                                <CardBody>
                                    <div className="feature-icon-wrap donor-icon">
                                        <AlertCircle size={32} />
                                    </div>
                                    <h3>1. Donors Post Food</h3>
                                    <p>Restaurants or individuals list surplus food after a quick safety checklist.</p>
                                </CardBody>
                            </Card>
                        </FadeIn>

                        <FadeIn delay={0.2}>
                            <Card hoverable className="feature-card">
                                <CardBody>
                                    <div className="feature-icon-wrap ngo-icon">
                                        <MapPin size={32} />
                                    </div>
                                    <h3>2. NGOs Find & Request</h3>
                                    <p>NGOs view nearby available food on an interactive map and send a request.</p>
                                </CardBody>
                            </Card>
                        </FadeIn>

                        <FadeIn delay={0.3}>
                            <Card hoverable className="feature-card">
                                <CardBody>
                                    <div className="feature-icon-wrap volunteer-icon">
                                        <Truck size={32} />
                                    </div>
                                    <h3>3. Volunteers Deliver</h3>
                                    <p>Volunteers pick up the food and deliver it to the NGO with real-time tracking.</p>
                                </CardBody>
                            </Card>
                        </FadeIn>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="cta-section section">
                <div className="container cta-container">
                    <div className="cta-content">
                        <h2>Ready to make an impact?</h2>
                        <p>Join thousands of others in our mission to eliminate food waste and hunger.</p>
                        <div className="cta-actions">
                            <Link to="/signup">
                                <Button size="lg" variant="secondary" icon={ArrowRight}>Join as a Volunteer</Button>
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
