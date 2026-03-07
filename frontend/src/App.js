import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import AiPage from './pages/AiPage';
import AppointmentPage from './pages/AppointmentPage';
import AdminDashboard from './pages/AdminDashboard';
import './index.css';

function PrivateRoute({ children, allowedRole }) {
  const token = localStorage.getItem('token');
  const role = localStorage.getItem('role');
  if (!token) return <Navigate to="/login" />;
  if (allowedRole && role !== allowedRole) return <Navigate to="/dashboard" />;
  return children;
}

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Navigate to="/login" />} />
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard" element={
          <PrivateRoute><Dashboard /></PrivateRoute>
        } />
        <Route path="/ai" element={
          <PrivateRoute><AiPage /></PrivateRoute>
        } />
        <Route path="/appointments" element={
          <PrivateRoute><AppointmentPage /></PrivateRoute>
        } />
        <Route path="/admin" element={
          <PrivateRoute allowedRole="admin"><AdminDashboard /></PrivateRoute>
        } />
        <Route path="*" element={<Navigate to="/login" />} />
      </Routes>
    </BrowserRouter>
  );
}
