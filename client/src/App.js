import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
import Login from './components/Login';
import Register from './components/Register';
import Dashboard from './components/Dashboard';
import ContractsList from './components/ContractsList';
import ProductList from './components/ProductList';
import ProductForm from './components/ProductForm';
import ChatRoom from './components/ChatRoom';
import './index.css';

function AppContent() {
  return (
    <div className="app">
      <Navbar />
      <Routes>
        <Route path="/" element={<Navigate to="/login" />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
        <Route path="/chat/:contractId" element={<ProtectedRoute><ChatRoom /></ProtectedRoute>} />


      </Routes>
    </div>
  );
}

function ProtectedRoute({ children }) {
  return children;
}

function App() {
  return (
    <AuthProvider>
      <Router>
        <AppContent />
      </Router>
    </AuthProvider>
  );
}

export default App;

