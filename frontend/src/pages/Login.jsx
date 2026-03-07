import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import './Login.css';

const API = 'http://localhost:5000';

export default function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        try {
            const res = await axios.post(`${API}/auth/login`, { email, password });
            localStorage.setItem('token', res.data.token);
            localStorage.setItem('role', res.data.role);
            if (res.data.role === 'admin') navigate('/admin');
            else navigate('/dashboard');
        } catch {
            setError('Invalid email or password. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    const fillDemo = (type) => {
        if (type === 'admin') { setEmail('admin@gmail.com'); setPassword('admin123'); }
        else { setEmail('user@gmail.com'); setPassword('user123'); }
    };

    return (
        <div className="login-root">
            {/* Background blobs */}
            <div className="blob blob-1" />
            <div className="blob blob-2" />

            <div className="login-container fade-in">
                {/* Left Panel */}
                <div className="login-hero">
                    <div className="hero-icon">🏥</div>
                    <h1>HealthCare AI</h1>
                    <p>Your intelligent health companion — AI-powered symptoms checker, smart doctor recommendations, and seamless appointment booking.</p>
                    <div className="features-list">
                        <div className="feature-item"><span>🤖</span> AI Symptom Checker</div>
                        <div className="feature-item"><span>👨‍⚕️</span> Expert Doctor Network</div>
                        <div className="feature-item"><span>📅</span> Easy Appointments</div>
                        <div className="feature-item"><span>🔒</span> Secure & Private</div>
                    </div>
                    <div className="demo-badges">
                        <span className="demo-label">Quick Demo Access:</span>
                        <button className="demo-btn" onClick={() => fillDemo('user')}>👤 Patient Login</button>
                        <button className="demo-btn" onClick={() => fillDemo('admin')}>🛡️ Admin Login</button>
                    </div>
                </div>

                {/* Right Panel */}
                <div className="login-form-panel">
                    <div className="form-header">
                        <h2>Welcome Back</h2>
                        <p>Sign in to your healthcare account</p>
                    </div>

                    <form onSubmit={handleLogin} className="login-form">
                        <div className="form-group">
                            <label>Email Address</label>
                            <input
                                className="input-field"
                                type="email"
                                placeholder="Enter your email"
                                value={email}
                                onChange={e => setEmail(e.target.value)}
                                required
                            />
                        </div>
                        <div className="form-group">
                            <label>Password</label>
                            <input
                                className="input-field"
                                type="password"
                                placeholder="Enter your password"
                                value={password}
                                onChange={e => setPassword(e.target.value)}
                                required
                            />
                        </div>

                        {error && <div className="error-msg">⚠️ {error}</div>}

                        <button className="btn btn-primary login-submit" type="submit" disabled={loading}>
                            {loading ? <><span className="spinner" /> Signing in...</> : '→ Sign In'}
                        </button>
                    </form>

                    <div className="login-hint">
                        <p>Demo credentials:</p>
                        <code>user@gmail.com / user123</code>
                        <code>admin@gmail.com / admin123</code>
                    </div>
                </div>
            </div>
        </div>
    );
}
