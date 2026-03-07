import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import './Navbar.css';

export default function Navbar() {
    const navigate = useNavigate();
    const location = useLocation();
    const role = localStorage.getItem('role');

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('role');
        navigate('/login');
    };

    const navLinks = role === 'admin'
        ? [{ path: '/admin', icon: '🛡️', label: 'Dashboard' }]
        : [
            { path: '/dashboard', icon: '🏠', label: 'Home' },
            { path: '/ai', icon: '🤖', label: 'AI Chat' },
            { path: '/appointments', icon: '📅', label: 'Appointments' },
        ];

    if (!role) return null;

    return (
        <nav className="navbar">
            <div className="nav-inner">
                {/* Logo */}
                <Link to={role === 'admin' ? '/admin' : '/dashboard'} className="nav-logo">
                    <span className="logo-icon">🏥</span>
                    <span className="logo-text">HealthCare<span className="logo-ai"> AI</span></span>
                </Link>

                {/* Links */}
                <div className="nav-links">
                    {navLinks.map(link => (
                        <Link
                            key={link.path}
                            to={link.path}
                            className={`nav-link ${location.pathname === link.path ? 'active' : ''}`}
                        >
                            <span>{link.icon}</span> {link.label}
                        </Link>
                    ))}
                </div>

                {/* Right side */}
                <div className="nav-right">
                    <span className="nav-role-badge">
                        {role === 'admin' ? '🛡️ Admin' : '👤 Patient'}
                    </span>
                    <button className="btn btn-ghost logout-btn" onClick={handleLogout}>
                        🚪 Logout
                    </button>
                </div>
            </div>
        </nav>
    );
}
