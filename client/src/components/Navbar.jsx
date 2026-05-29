import React, { useState, useContext } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Heart, Menu, X, User, LogOut } from 'lucide-react';
import { AppContext } from '../context/AppContext';
import './Navbar.css';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const location = useLocation();
    const navigate = useNavigate();
    const { user, logout } = useContext(AppContext);

    const toggleMenu = () => setIsOpen(!isOpen);
    const closeMenu = () => setIsOpen(false);

    const handleLogout = () => {
        logout();
        navigate('/');
        closeMenu();
    };

    return (
        <nav className="navbar">
            <div className="navbar-container container">
                {/* Logo and Branding with Fade-In */}
                <Link to="/" className="navbar-brand-container fade-in-logo" onClick={closeMenu}>
                    <img
                        src="/akshaya-patra-logo.jpg"
                        alt="Akshaya Patra Logo"
                        className="brand-logo-img"
                    />
                    <div className="brand-text-block">
                        <span className="brand-title">Akshaya Patra</span>
                        <span className="brand-tagline">Serve with Love.</span>
                    </div>
                </Link>

                {/* Desktop Menu */}
                <div className="nav-menu">
                    <Link to="/" className={`nav-link ${location.pathname === '/' ? 'active' : ''}`}>Home</Link>
                    <Link to="/donor" className={`nav-link ${location.pathname === '/donor' ? 'active' : ''}`}>Donate Food</Link>
                    <Link to="/ngo" className={`nav-link ${location.pathname === '/ngo' ? 'active' : ''}`}>Find Food</Link>
                    <Link to="/volunteer" className={`nav-link ${location.pathname === '/volunteer' ? 'active' : ''}`}>Volunteer</Link>
                </div>

                <div className="nav-actions">
                    {user ? (
                        <div className="user-menu-desktop" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                            <span className="text-secondary" style={{ fontSize: '0.9rem' }}>
                                Hi, {user.name?.split(' ')[0] || user.organization || 'User'}
                            </span>
                            <button onClick={handleLogout} className="nav-btn-outline" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer', background: 'transparent', border: '1px solid var(--border-color)', padding: '0.5rem 1rem', borderRadius: 'var(--radius-md)' }}>
                                <LogOut size={16} /> Logout
                            </button>
                        </div>
                    ) : (
                        <>
                            <Link to="/login" className="nav-btn-outline"><User size={18} /> Login</Link>
                            <Link to="/signup" className="nav-btn-primary">Sign Up</Link>
                        </>
                    )}
                </div>

                {/* Mobile Menu Icon */}
                <button className="mobile-menu-icon" onClick={toggleMenu} aria-label="Toggle menu">
                    {isOpen ? <X size={28} /> : <Menu size={28} />}
                </button>
            </div>

            {/* Mobile Menu */}
            <div className={`mobile-menu ${isOpen ? 'active' : ''}`}>
                <Link to="/" className="mobile-nav-link" onClick={closeMenu}>Home</Link>
                <Link to="/donor" className="mobile-nav-link" onClick={closeMenu}>Donate Food</Link>
                <Link to="/ngo" className="mobile-nav-link" onClick={closeMenu}>Find Food</Link>
                <Link to="/volunteer" className="mobile-nav-link" onClick={closeMenu}>Volunteer</Link>

                <div className="mobile-nav-actions" style={{ flexDirection: 'column', marginTop: '1rem' }}>
                    {user ? (
                        <>
                            <div className="mobile-nav-link" style={{ borderBottom: 'none', color: 'var(--text-secondary)' }}>
                                Logged in as: {user.name || user.organization || 'User'}
                            </div>
                            <button onClick={handleLogout} className="nav-btn-outline" style={{ width: '100%', marginTop: '0.5rem', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '0.5rem', background: 'transparent', border: '1px solid var(--border-color)', padding: '0.75rem', borderRadius: 'var(--radius-md)', cursor: 'pointer' }}>
                                <LogOut size={18} /> Logout
                            </button>
                        </>
                    ) : (
                        <>
                            <Link to="/login" className="nav-btn-outline" onClick={closeMenu}>Login</Link>
                            <Link to="/signup" className="nav-btn-primary" onClick={closeMenu}>Sign Up</Link>
                        </>
                    )}
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
