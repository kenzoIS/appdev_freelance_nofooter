// src/pages/HomePage.jsx
import React from 'react';
import { Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import './HomePage.css';
import MainNavbar from '../components/MainNavbar'; // Import the MainNavbar
import MainFooter from '../components/MainFooter';
/* HERO IMAGE */
import heroImg from '../assets/homepagelogo.png';

const HomePage = () => {
  return (
    <>
      {/* MainNavbar added here */}
      <MainNavbar />
      {/* MAIN HOMEPAGE CONTENT */}
      <div className="homepage-container">
        {/* Professional large centered caption */}
        <h1 className="homepage-title">
          BUILD YOUR PROFILE AND GET DISCOVERED
        </h1>

        {/* Hero Illustration */}
        <img
          src={heroImg}
          alt="Freelancers"
          className="hero-img"
        />

        {/* Role Buttons */}
        <div className="button-row">
          <Button
            as={Link}
            to="/login"
            className="btn-pill btn-primary-pill"
          >
            Freelance
          </Button>

          <Button
            as={Link}
            to="/admin-login"
            className="btn-pill btn-secondary-pill"
          >
            Admin
          </Button>
        </div>
             
        <MainFooter />
      </div>
    </>
  );
};

export default HomePage;
