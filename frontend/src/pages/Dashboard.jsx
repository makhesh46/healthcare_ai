import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Dashboard.css';

const stats = [
    { icon: '👨‍⚕️', label: 'Specialist Doctors', value: '10+', color: 'blue' },
    { icon: '📅', label: 'Appointments Today', value: '24/7', color: 'teal' },
    { icon: '🤖', label: 'AI Consultations', value: 'Free', color: 'purple' },
    { icon: '⭐', label: 'Patient Satisfaction', value: '98%', color: 'green' },
];

const features = [
    {
        icon: '🤖',
        title: 'AI Health Assistant',
        desc: 'Describe your symptoms and get instant AI-powered health guidance and specialist recommendations.',
        action: '/ai',
        cta: 'Chat Now',
        color: 'blue'
    },
    {
        icon: '📅',
        title: 'Book Appointment',
        desc: 'Schedule a consultation with our specialist doctors at your preferred date and time.',
        action: '/appointments',
        cta: 'Book Now',
        color: 'teal'
    },
    {
        icon: '💊',
        title: 'Health Tips',
        desc: 'Get curated health tips, preventive care advice, and wellness guidance from our experts.',
        action: '/ai',
        cta: 'Learn More',
        color: 'purple'
    },
];

const departments = [
    { icon: '❤️', name: 'Cardiology' },
    { icon: '🧠', name: 'Neurology' },
    { icon: '👶', name: 'Pediatrics' },
    { icon: '🦴', name: 'Orthopedics' },
    { icon: '🧬', name: 'Dermatology' },
    { icon: '👁️', name: 'Ophthalmology' },
    { icon: '🧘', name: 'Psychiatry' },
    { icon: '🩺', name: 'General Medicine' },
];

export default function Dashboard() {
    const navigate = useNavigate();
    const role = localStorage.getItem('role');

    return (
        <div className="dashboard-root">
            {/* Hero Section */}
            <section className="hero-section fade-in">
                <div className="hero-content">
                    <div className="hero-badge badge badge-blue">🚑 AI-Powered Healthcare Platform</div>
                    <h1 className="hero-title">
                        Your Health, <br />
                        <span className="gradient-text">Our Priority</span>
                    </h1>
                    <p className="hero-desc">
                        Experience next-generation healthcare with AI-driven symptom analysis, expert doctor network, and effortless appointment management — all in one place.
                    </p>
                    <div className="hero-actions">
                        <button className="btn btn-primary" onClick={() => navigate('/ai')}>🤖 Talk to AI Doctor</button>
                        <button className="btn btn-ghost" onClick={() => navigate('/appointments')}>📅 Book Appointment</button>
                    </div>
                </div>
                <div className="hero-visual">
                    <div className="hero-ring ring-1" />
                    <div className="hero-ring ring-2" />
                    <div className="hero-ring ring-3" />
                    <div className="hero-center-icon">🏥</div>
                    <div className="orbit-icon o1">💊</div>
                    <div className="orbit-icon o2">🔬</div>
                    <div className="orbit-icon o3">🩺</div>
                    <div className="orbit-icon o4">❤️</div>
                </div>
            </section>

            {/* Stats Row */}
            <section className="stats-section fade-in">
                {stats.map((s, i) => (
                    <div key={i} className={`stat-card glass-card stat-${s.color}`}>
                        <div className="stat-icon">{s.icon}</div>
                        <div className="stat-value">{s.value}</div>
                        <div className="stat-label">{s.label}</div>
                    </div>
                ))}
            </section>

            {/* Features */}
            <section className="features-section">
                <h2 className="section-title">What We Offer</h2>
                <p className="section-subtitle">Comprehensive healthcare solutions powered by AI</p>
                <div className="features-grid">
                    {features.map((f, i) => (
                        <div key={i} className={`feature-card glass-card feature-${f.color} fade-in`} style={{ animationDelay: `${i * 0.1}s` }}>
                            <div className="feature-icon">{f.icon}</div>
                            <h3>{f.title}</h3>
                            <p>{f.desc}</p>
                            <button className="btn btn-ghost feature-btn" onClick={() => navigate(f.action)}>{f.cta} →</button>
                        </div>
                    ))}
                </div>
            </section>

            {/* Departments */}
            <section className="departments-section">
                <h2 className="section-title">Our Specialties</h2>
                <p className="section-subtitle">Expert care across all major medical departments</p>
                <div className="departments-grid">
                    {departments.map((d, i) => (
                        <div key={i} className="dept-card glass-card fade-in" style={{ animationDelay: `${i * 0.05}s` }}>
                            <span className="dept-icon">{d.icon}</span>
                            <span className="dept-name">{d.name}</span>
                        </div>
                    ))}
                </div>
            </section>

            {/* Emergency Banner */}
            <section className="emergency-banner glass-card" style={{ cursor: 'pointer' }} onClick={() => window.location.href = 'tel:108'}>
                <div className="emergency-content">
                    <span className="emergency-icon">🚨</span>
                    <div>
                        <h3>Medical Emergency?</h3>
                        <p>Our emergency ward is open 24/7. Tap to call 108 immediately.</p>
                    </div>
                </div>
                <a href="tel:108" className="emergency-number" onClick={e => e.stopPropagation()}>📞 108</a>
            </section>
        </div>
    );
}
