import React from 'react';
import './AppointmentCard.css';

export default function AppointmentCard({ appointment, onCancel, isAdmin }) {
    const { _id, patientName, patientAge, doctorName, department, date, time } = appointment;
    return (
        <div className="appt-card glass-card fade-in">
            <div className="appt-card-header">
                <div className="appt-patient-icon">👤</div>
                <div>
                    <h4 className="appt-patient-name">{patientName}</h4>
                    <span className="appt-age">Age: {patientAge} yrs</span>
                </div>
                <span className="badge badge-green appt-status">✅ Scheduled</span>
            </div>

            <div className="appt-divider" />

            <div className="appt-details">
                <div className="appt-detail-item">
                    <span className="detail-icon">👨‍⚕️</span>
                    <div>
                        <span className="detail-label">Doctor</span>
                        <span className="detail-value">{doctorName}</span>
                    </div>
                </div>
                <div className="appt-detail-item">
                    <span className="detail-icon">🏥</span>
                    <div>
                        <span className="detail-label">Department</span>
                        <span className="detail-value">{department}</span>
                    </div>
                </div>
                <div className="appt-detail-item">
                    <span className="detail-icon">📅</span>
                    <div>
                        <span className="detail-label">Date</span>
                        <span className="detail-value">{date}</span>
                    </div>
                </div>
                <div className="appt-detail-item">
                    <span className="detail-icon">🕐</span>
                    <div>
                        <span className="detail-label">Time</span>
                        <span className="detail-value">{time}</span>
                    </div>
                </div>
            </div>

            <button className="btn btn-danger cancel-btn" onClick={() => onCancel(_id)}>
                ❌ Cancel Appointment
            </button>
        </div>
    );
}
