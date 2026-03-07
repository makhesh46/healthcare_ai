import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './AdminDashboard.css';

const API = 'http://localhost:5000';

export default function AdminDashboard() {
    const [appointments, setAppointments] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');
    const [deletingId, setDeletingId] = useState(null);

    const fetchData = async () => {
        setLoading(true);
        try {
            const res = await axios.get(`${API}/appointments`);
            setAppointments(res.data);
        } catch { }
        setLoading(false);
    };

    useEffect(() => { fetchData(); }, []);

    const handleDelete = async (id) => {
        if (!window.confirm('Delete this appointment?')) return;
        setDeletingId(id);
        try {
            await axios.delete(`${API}/appointments/${id}`);
            setAppointments(prev => prev.filter(a => a._id !== id));
        } catch { alert('Failed to delete'); }
        setDeletingId(null);
    };

    const filtered = appointments.filter(a =>
        a.patientName?.toLowerCase().includes(search.toLowerCase()) ||
        a.doctorName?.toLowerCase().includes(search.toLowerCase()) ||
        a.department?.toLowerCase().includes(search.toLowerCase())
    );

    const stats = [
        { label: 'Total Appointments', value: appointments.length, icon: '📋', color: 'blue' },
        { label: 'Unique Patients', value: new Set(appointments.map(a => a.patientName)).size, icon: '👥', color: 'teal' },
        { label: 'Departments', value: new Set(appointments.map(a => a.department)).size, icon: '🏥', color: 'purple' },
        { label: 'Today\'s Date', value: new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'short' }), icon: '📅', color: 'green' },
    ];

    return (
        <div className="admin-page page-wrapper">
            <div className="admin-header">
                <div>
                    <h1 className="page-title">🛡️ Admin Dashboard</h1>
                    <p className="page-subtitle">Manage all patient appointments and system data</p>
                </div>
                <button className="btn btn-ghost refresh-btn" onClick={fetchData}>🔄 Refresh</button>
            </div>

            {/* Stats */}
            <div className="admin-stats">
                {stats.map((s, i) => (
                    <div key={i} className={`admin-stat glass-card stat-${s.color}`}>
                        <span className="astat-icon">{s.icon}</span>
                        <div>
                            <div className="astat-value">{s.value}</div>
                            <div className="astat-label">{s.label}</div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Search */}
            <div className="admin-search">
                <span className="search-icon">🔍</span>
                <input
                    className="input-field search-input"
                    placeholder="Search by patient name, doctor, or department..."
                    value={search}
                    onChange={e => setSearch(e.target.value)}
                />
            </div>

            {/* Table */}
            <div className="admin-table-wrap glass-card">
                <div className="table-header-row">
                    <h3>All Appointments</h3>
                    <span className="badge badge-blue">{filtered.length} records</span>
                </div>

                {loading ? (
                    <div className="admin-loading"><span className="spinner" /> Loading...</div>
                ) : filtered.length === 0 ? (
                    <div className="admin-empty">
                        <div>📭</div>
                        <p>{search ? 'No results found for your search.' : 'No appointments in the system.'}</p>
                    </div>
                ) : (
                    <div className="table-container">
                        <table className="admin-table">
                            <thead>
                                <tr>
                                    <th>#</th>
                                    <th>Patient Name</th>
                                    <th>Age</th>
                                    <th>Doctor</th>
                                    <th>Department</th>
                                    <th>Date</th>
                                    <th>Time</th>
                                    <th>Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                {filtered.map((a, i) => (
                                    <tr key={a._id} className="fade-in" style={{ animationDelay: `${i * 0.03}s` }}>
                                        <td className="row-num">{i + 1}</td>
                                        <td><strong>{a.patientName}</strong></td>
                                        <td>{a.patientAge} yrs</td>
                                        <td>{a.doctorName}</td>
                                        <td><span className="badge badge-purple">{a.department}</span></td>
                                        <td>{a.date}</td>
                                        <td>{a.time}</td>
                                        <td>
                                            <button
                                                className="btn btn-danger delete-btn"
                                                onClick={() => handleDelete(a._id)}
                                                disabled={deletingId === a._id}
                                            >
                                                {deletingId === a._id ? <span className="spinner" /> : '🗑️ Delete'}
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </div>
    );
}
