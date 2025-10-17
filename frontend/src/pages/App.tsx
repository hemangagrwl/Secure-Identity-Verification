import React from 'react';
import { Link, Route, Routes, Navigate } from 'react-router-dom';
import { Login } from './Login';
import { Register } from './Register';
import { Upload } from './Upload';
import { Status } from './Status';
import { Credential } from './Credential';
import { Admin } from './Admin';

export default function App() {
  return (
    <div style={{ maxWidth: 840, margin: '0 auto', padding: 16 }}>
      <nav style={{ display: 'flex', gap: 12, marginBottom: 16 }}>
        <Link to="/login">Login</Link>
        <Link to="/register">Register</Link>
        <Link to="/upload">Upload</Link>
        <Link to="/status">Status</Link>
        <Link to="/credential">Credential</Link>
        <Link to="/admin">Admin</Link>
      </nav>
      <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/upload" element={<Upload />} />
        <Route path="/status" element={<Status />} />
        <Route path="/credential" element={<Credential />} />
        <Route path="/admin" element={<Admin />} />
      </Routes>
    </div>
  );
}
