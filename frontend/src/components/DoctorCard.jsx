import React from 'react';
import { useNavigate } from 'react-router-dom';
import './DoctorCard.css';

export default function DoctorCard({ doctor, highlight }) {
    const navigate = useNavigate();
    if (!doctor) return null;
    return (
        <div className={`doctor-card glass-card ${highlight ? 'highlighted' : ''}`}>
            <div className="doctor-avatar">👨‍⚕️</div>
            <div className="doctor-info">
                <h4 className="doctor-name">{doctor.name}</h4>
                <p className="doctor-dept">{doctor.dept}</p>
                <div className="doctor-meta">
                    <span className="badge badge-green">🕐 {doctor.time}</span>
                    {doctor.available && <span className="badge badge-blue">✅ Available</span>}
                </div>
                <button className="btn btn-primary book-appt-btn" onClick={() => navigate('/appointments', { state: { doctorName: doctor.name, department: doctor.dept } })}>
                    📅 Book Appointment
                </button>
            </div>
        </div>
    );
}
