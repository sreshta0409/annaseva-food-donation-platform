import React, { useState, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, User, Heart, Building, Phone } from 'lucide-react';
import Button from '../components/ui/Button';
import Card, { CardBody } from '../components/ui/Card';
import FadeIn from '../components/ui/FadeIn';
import { AppContext } from '../context/AppContext';
import './Auth.css';

const Signup = () => {
    const navigate = useNavigate();
    const { signup } = useContext(AppContext);
    const [role, setRole] = useState('donor');
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        phone: '',
        organization: ''
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        signup({
            ...formData,
            role
        });

        if (role === 'donor') navigate('/donor');
        if (role === 'ngo') navigate('/ngo');
        if (role === 'volunteer') navigate('/volunteer');
    };

    return (
        <div className="auth-page page-fade-enter-active">
            <div className="container auth-container">
                <FadeIn delay={0.1}>
                    <div className="auth-brand text-center">
                        <Link to="/" className="auth-logo">
                            <img src="/akshaya-patra-logo.jpg" alt="Akshaya Patra Logo" style={{ height: '40px', width: 'auto', objectFit: 'contain' }} />
                        </Link>
                        <h2>Create an Account</h2>
                        <p className="text-secondary">Join us in making a difference today</p>
                    </div>

                    <Card className="auth-card">
                        <CardBody>
                            <div className="role-selector">
                                <button
                                    type="button"
                                    className={`role-btn ${role === 'donor' ? 'active' : ''}`}
                                    onClick={() => setRole('donor')}
                                >
                                    Donor
                                </button>
                                <button
                                    type="button"
                                    className={`role-btn ${role === 'ngo' ? 'active' : ''}`}
                                    onClick={() => setRole('ngo')}
                                >
                                    NGO
                                </button>
                                <button
                                    type="button"
                                    className={`role-btn ${role === 'volunteer' ? 'active' : ''}`}
                                    onClick={() => setRole('volunteer')}
                                >
                                    Volunteer
                                </button>
                            </div>

                            <form className="auth-form" onSubmit={handleSubmit}>
                                <div className="form-group">
                                    <label>Full Name / Contact Person</label>
                                    <div className="input-with-icon">
                                        <User size={20} className="input-icon" />
                                        <input
                                            type="text"
                                            name="name"
                                            value={formData.name}
                                            onChange={handleChange}
                                            placeholder="Jane Doe"
                                            required
                                        />
                                    </div>
                                </div>

                                {(role === 'donor' || role === 'ngo') && (
                                    <div className="form-group">
                                        <label>{role === 'donor' ? 'Restaurant / Organization Name' : 'NGO Name'}</label>
                                        <div className="input-with-icon">
                                            <Building size={20} className="input-icon" />
                                            <input
                                                type="text"
                                                name="organization"
                                                value={formData.organization}
                                                onChange={handleChange}
                                                placeholder={role === 'donor' ? 'e.g. The Grand Cafe' : 'e.g. Hope Foundation'}
                                                required
                                            />
                                        </div>
                                    </div>
                                )}

                                <div className="form-group">
                                    <label>Email Address</label>
                                    <div className="input-with-icon">
                                        <Mail size={20} className="input-icon" />
                                        <input
                                            type="email"
                                            name="email"
                                            value={formData.email}
                                            onChange={handleChange}
                                            placeholder="Enter your email"
                                            required
                                        />
                                    </div>
                                </div>

                                <div className="form-group">
                                    <label>Phone Number</label>
                                    <div className="input-with-icon">
                                        <Phone size={20} className="input-icon" />
                                        <input
                                            type="tel"
                                            name="phone"
                                            value={formData.phone}
                                            onChange={handleChange}
                                            placeholder="Enter your phone number"
                                            required
                                        />
                                    </div>
                                </div>

                                <div className="form-group">
                                    <label>Password</label>
                                    <div className="input-with-icon">
                                        <Lock size={20} className="input-icon" />
                                        <input
                                            type="password"
                                            name="password"
                                            value={formData.password}
                                            onChange={handleChange}
                                            placeholder="Create a password"
                                            required
                                        />
                                    </div>
                                </div>

                                <p className="terms-text text-center">
                                    By signing up, you agree to our <a href="#">Terms of Service</a> and <a href="#">Privacy Policy</a>.
                                </p>

                                <Button fullWidth size="lg" type="submit">Create Account</Button>
                            </form>
                        </CardBody>
                    </Card>

                    <p className="auth-redirect text-center">
                        Already have an account? <Link to="/login" className="text-secondary font-semibold">Log In</Link>
                    </p>
                </FadeIn>
            </div>
        </div>
    );
};

export default Signup;
