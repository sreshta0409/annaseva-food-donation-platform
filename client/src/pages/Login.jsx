import React, { useState, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, User, Heart, AlertCircle } from 'lucide-react';
import Button from '../components/ui/Button';
import Card, { CardBody } from '../components/ui/Card';
import FadeIn from '../components/ui/FadeIn';
import { AppContext } from '../context/AppContext';
import './Auth.css';

const Login = () => {
    const navigate = useNavigate();
    const { login } = useContext(AppContext);
    const [role, setRole] = useState('donor');
    const [formData, setFormData] = useState({ email: '', password: '' });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        // Use global app context to store the fake user
        login({
            email: formData.email,
            name: formData.email.split('@')[0],
            role: role,
            organization: role === 'donor' ? 'The Grand Cafe' : role === 'ngo' ? 'Hope Foundation' : ''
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
                        <h2>Welcome Back</h2>
                        <p className="text-secondary">Log in to continue your impact journey</p>
                    </div>

                    <Card className="auth-card">
                        <CardBody>
                            <div className="role-selector">
                                <button
                                    className={`role-btn ${role === 'donor' ? 'active' : ''}`}
                                    onClick={() => setRole('donor')}
                                >
                                    Donor
                                </button>
                                <button
                                    className={`role-btn ${role === 'ngo' ? 'active' : ''}`}
                                    onClick={() => setRole('ngo')}
                                >
                                    NGO
                                </button>
                                <button
                                    className={`role-btn ${role === 'volunteer' ? 'active' : ''}`}
                                    onClick={() => setRole('volunteer')}
                                >
                                    Volunteer
                                </button>
                            </div>

                            <form className="auth-form" onSubmit={handleSubmit}>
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
                                    <label>Password</label>
                                    <div className="input-with-icon">
                                        <Lock size={20} className="input-icon" />
                                        <input
                                            type="password"
                                            name="password"
                                            value={formData.password}
                                            onChange={handleChange}
                                            placeholder="Enter your password"
                                            required
                                        />
                                    </div>
                                </div>

                                <div className="auth-options">
                                    <label className="checkbox-label">
                                        <input type="checkbox" /> Remember me
                                    </label>
                                    <a href="#" className="forgot-link">Forgot password?</a>
                                </div>

                                <Button fullWidth size="lg" type="submit">Log In</Button>
                            </form>
                        </CardBody>
                    </Card>

                    <p className="auth-redirect text-center">
                        Don't have an account? <Link to="/signup" className="text-primary font-semibold">Sign Up</Link>
                    </p>
                </FadeIn>
            </div>
        </div>
    );
};

export default Login;
