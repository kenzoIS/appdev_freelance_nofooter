// src/App.js
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// Removed PageLayout import
// import PageLayout from './layout/PageLayout'; 

import HomePage from './pages/HomePage';
import LoginPage from './pages/LogInPage';
import LogInPageAdmin from './pages/LogInPageAdmin'; // Ensure this import is correct
import AdminPage from './pages/AdminPage';
import AboutPage from './pages/AboutUsPage';
import HowItWorksPage from './pages/HowItWorksPage';
import ContactPage from './pages/ContactPage';
import PrivacyPolicyPage from "./pages/PrivacyPolicyPage";
import WorkWithUsPage from "./pages/WorkWithUsPage";

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/admin-login" element={<LogInPageAdmin />} />
        <Route path="/admin" element={<AdminPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/how-it-works" element={<HowItWorksPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
        <Route path="/work-with-us" element={<WorkWithUsPage />} />
      </Routes>
    </Router>
  );
};

export default App;
