import React from 'react';
import { Link } from 'react-router-dom';
import './PendingPage.css';  // Ensure you have a separate CSS file for this page's styles
import MainNavbar from "../components/MainNavbar";
import MainFooter from '../components/MainFooter';
const PendingPage = () => {
  return (
    <>
    <MainNavbar />
    <div className="pending-page">
      <div className="pending-main">
        <h1 className="pending-title">Pending Approval</h1>
        <p className="pending-subtitle">Thank you for creating your profile!</p>

        <div className="pending-message">
          <div className="pending-info">
            <p className="pending-status">
              Your account is currently <span className="highlight">under review</span>
            </p>
            <p className="pending-substatus">This process usually takes 24-48 hours</p>
            <p className="pending-note">
              We’re working hard to get you approved as quickly as possible. You will receive an email notification once your profile has been approved and is ready to use.
            </p>
          </div>
        </div>

        <div className="pending-next">
          <p>What happens next?</p>
          <ul>
            <li>Our team will review the information you provided.</li>
            <li>We may contact you if you need any additional details.</li>
            <li>You’ll receive an email notification when your account is approved.</li>
          </ul>
        </div>

        <div className="back-home-btn">
          <Link to="/" className="back-home-link">Back to Homepage</Link>
        </div>
      </div>
    </div>
    <MainFooter />
    </>
  );
};

export default PendingPage;
