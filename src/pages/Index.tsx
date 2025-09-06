
import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import LoginScreen from '../components/LoginScreen';
import MainLayout from '../components/MainLayout';
import Feed from '../components/Feed';
import Battles from '../components/Battles';
import Profile from '../components/Profile';
import TechNews from '../components/TechNews';

const Index = () => {
  const [username, setUsername] = useState('');
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    // Check if user is already logged in
    const savedUsername = localStorage.getItem('glitchverse_username');
    if (savedUsername) {
      setUsername(savedUsername);
      setIsLoggedIn(true);
    }
  }, []);

  const handleLogin = (user: string) => {
    setUsername(user);
    setIsLoggedIn(true);
    localStorage.setItem('glitchverse_username', user);
  };

  const handleLogout = () => {
    setUsername('');
    setIsLoggedIn(false);
    localStorage.removeItem('glitchverse_username');
  };

  if (!isLoggedIn) {
    return (
      <Router>
        <Routes>
          <Route path="/tech-news" element={<TechNews />} />
          <Route path="*" element={<LoginScreen onLogin={handleLogin} />} />
        </Routes>
      </Router>
    );
  }

  return (
    <Router>
      <MainLayout username={username} onLogout={handleLogout}>
        <Routes>
          <Route path="/" element={<Navigate to="/feed" replace />} />
          <Route path="/feed" element={<Feed username={username} />} />
          <Route path="/battles" element={<Battles username={username} />} />
          <Route path="/profile" element={<Profile username={username} />} />
          <Route path="/tech-news" element={<TechNews />} />
        </Routes>
      </MainLayout>
    </Router>
  );
};

export default Index;
