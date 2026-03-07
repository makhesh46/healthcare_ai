import React, { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import { useLocation } from 'react-router-dom';
import AppointmentCard from '../components/AppointmentCard';
import './AppointmentPage.css';

const API = 'http://localhost:5000';

const doctorsList = [
    { name: 'Dr. Kumar', dept: 'General Physician' },
    { name: 'Dr. Anitha', dept: 'Pediatrics' },
    { name: 'Dr. Rajesh', dept: 'Cardiology' },
    { name: 'Dr. Priya', dept: 'Dermatology' },
    { name: 'Dr. Suresh', dept: 'Neurology' },
    { name: 'Dr. Meena', dept: 'Orthopedics' },
    { name: 'Dr. Arjun', dept: 'Psychiatry' },
    { name: 'Dr. Lakshmi', dept: 'Ophthalmology' },
    { name: 'Dr. Venkat', dept: 'ENT' },
    { name: 'Dr. Divya', dept: 'Endocrinology' },
];

const initialForm = { patientName: '', patientAge: '', doctorName: '', department: '', date: '', time: '' };

export default function AppointmentPage() {
    const location = useLocation();
    const [form, setForm] = useState(initialForm);
    const [appointments, setAppointments] = useState([]);
    const [loading, setLoading] = useState(false);
    const [submitting, setSubmitting] = useState(false);
    const [success, setSuccess] = useState('');
    const [activeTab, setActiveTab] = useState('book');
    const [dropdownOpen, setDropdownOpen] = useState(false);
    const dropdownRef = useRef(null);

    // Auto-fill doctor from AI Chat navigation state
    useEffect(() => {
        if (location.state?.doctorName) {
            setForm(f => ({
                ...f,
                doctorName: location.state.doctorName,
                department: location.state.department || ''
            }));
        }
    }, [location.state]);

    // Close dropdown on outside click
    useEffect(() => {
        const handler = (e) => {
            if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
                setDropdownOpen(false);
            }
        };
        document.addEventListener('mousedown', handler);
        return () => document.removeEventListener('mousedown', handler);
    }, []);

    const fetchAppointments = async () => {
        setLoading(true);
        try {
            const res = await axios.get(`${API}/appointments`);
            setAppointments(res.data);
        } catch { }
        setLoading(false);
    };

    useEffect(() => { fetchAppointments(); }, []);

    const handleChange = (e) => {
        setForm(f => ({ ...f, [e.target.name]: e.target.value }));
    };

    const selectDoctor = (doc) => {
        setForm(f => ({ ...f, doctorName: doc.name, department: doc.dept }));
        setDropdownOpen(false);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSubmitting(true);
        setSuccess('');
        try {
            await axios.post(`${API}/appointments`, form);
            setSuccess('✅ Appointment booked successfully!');
            setForm(initialForm);
            fetchAppointments();
            setTimeout(() => { setActiveTab('view'); setSuccess(''); }, 1500);
        } catch {
            setSuccess('❌ Failed to book appointment. Please try again.');
        }
        setSubmitting(false);
    };

    const handleCancel = async (id) => {
        try {
            await axios.delete(`${API}/appointments/${id}`);
            setAppointments(prev => prev.filter(a => a._id !== id));
        } catch { alert('Failed to cancel appointment'); }
    };

    return (
        <div className="appt-page page-wrapper">
            <h1 className="page-title">📅 Appointments</h1>
            <p className="page-subtitle">Book and manage your medical appointments with ease</p>

            {/* Tabs */}
            <div className="tabs-row">
                <button className={`tab-btn ${activeTab === 'book' ? 'active' : ''}`} onClick={() => setActiveTab('book')}>
                    ➕ Book New
                </button>
                <button className={`tab-btn ${activeTab === 'view' ? 'active' : ''}`} onClick={() => setActiveTab('view')}>
                    📋 My Appointments {appointments.length > 0 && <span className="tab-badge">{appointments.length}</span>}
                </button>
            </div>

            {activeTab === 'book' && (
                <div className="book-panel glass-card fade-in">
                    {location.state?.doctorName && (
                        <div className="autofill-banner">
                            ✨ Doctor <strong>{location.state.doctorName}</strong> auto-filled from AI recommendation!
                        </div>
                    )}
                    <h2>Book an Appointment</h2>
                    <p>Fill in the details below to schedule your consultation</p>
                    <form onSubmit={handleSubmit} className="booking-form">
                        <div className="form-row">
                            <div className="form-group">
                                <label>Patient Name *</label>
                                <input className="input-field" name="patientName" placeholder="Your full name" value={form.patientName} onChange={handleChange} required />
                            </div>
                            <div className="form-group">
                                <label>Age *</label>
                                <input className="input-field" name="patientAge" type="number" placeholder="Age in years" value={form.patientAge} onChange={handleChange} required min="1" max="120" />
                            </div>
                        </div>

                        {/* Custom Doctor Dropdown */}
                        <div className="form-group">
                            <label>Select Doctor *</label>
                            <div className="custom-dropdown" ref={dropdownRef}>
                                <button
                                    type="button"
                                    className={`dropdown-trigger input-field ${dropdownOpen ? 'open' : ''}`}
                                    onClick={() => setDropdownOpen(!dropdownOpen)}
                                >
                                    <span className={form.doctorName ? 'selected-text' : 'placeholder-text'}>
                                        {form.doctorName ? `${form.doctorName} — ${form.department}` : '-- Choose a specialist --'}
                                    </span>
                                    <span className={`dropdown-arrow ${dropdownOpen ? 'up' : ''}`}>▼</span>
                                </button>

                                {dropdownOpen && (
                                    <div className="dropdown-menu">
                                        {doctorsList.map((doc, i) => (
                                            <div
                                                key={i}
                                                className={`dropdown-item ${form.doctorName === doc.name ? 'selected' : ''}`}
                                                onClick={() => selectDoctor(doc)}
                                            >
                                                <span className="doc-item-icon">👨‍⚕️</span>
                                                <div className="doc-item-info">
                                                    <span className="doc-item-name">{doc.name}</span>
                                                    <span className="doc-item-dept">{doc.dept}</span>
                                                </div>
                                                {form.doctorName === doc.name && <span className="doc-check">✓</span>}
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </div>

                        <div className="form-row">
                            <div className="form-group">
                                <label>Preferred Date *</label>
                                <input className="input-field" name="date" type="date" value={form.date} onChange={handleChange} required min={new Date().toISOString().split('T')[0]} />
                            </div>
                            <div className="form-group">
                                <label>Preferred Time *</label>
                                <input className="input-field" name="time" type="time" value={form.time} onChange={handleChange} required />
                            </div>
                        </div>

                        {success && <div className={`form-msg ${success.includes('✅') ? 'success' : 'error'}`}>{success}</div>}

                        <button className="btn btn-primary submit-btn" type="submit" disabled={submitting || !form.doctorName}>
                            {submitting ? <><span className="spinner" /> Booking...</> : '📅 Confirm Appointment'}
                        </button>
                    </form>
                </div>
            )}

            {activeTab === 'view' && (
                <div className="view-panel fade-in">
                    {loading ? (
                        <div className="loading-state"><span className="spinner" /> Loading appointments...</div>
                    ) : appointments.length === 0 ? (
                        <div className="empty-state glass-card">
                            <div className="empty-icon">📭</div>
                            <h3>No appointments yet</h3>
                            <p>Book your first appointment to see it here</p>
                            <button className="btn btn-primary" onClick={() => setActiveTab('book')}>Book Now</button>
                        </div>
                    ) : (
                        <div className="appointments-grid">
                            {appointments.map(appt => (
                                <AppointmentCard key={appt._id} appointment={appt} onCancel={handleCancel} />
                            ))}
                        </div>
                    )}
                </div>
            )}
        </div>
    );
}
