// src/pages/FreelanceDashboardPage.jsx
import React from "react";
import MainSidebarFreelance from "../components/MainSidebarFreelance";
import "./FreelanceDashboardPage.css";
import MainNavbar from "../components/MainNavbar";

const FreelanceDashboardPage = () => {
  return (
    <>
      <MainNavbar />
      <div className="dashboard-page">
        <MainSidebarFreelance />
        
        <div className="dashboard-content">
          {/* Header */}
          <div className="dashboard-header">
            <h1>Freelance Dashboard</h1>
            <p className="user-role"></p>
          </div>

          {/* Top Stats Row */}
          <div className="stats-grid">
            <div className="stat-card earnings-card">
              <div className="stat-header">
                <h3>Total Earnings</h3>
              </div>
              <div className="stat-main">
                <p className="stat-value">₱12,530</p>
              </div>
            </div>

            <div className="stat-card bookings-card">
              <h3>Active Bookings</h3>
              <p className="stat-value">6</p>
              <div className="booking-details">
                <span>Upcoming: 2</span>
                <span>Notifications: 3</span>
              </div>
            </div>

            <div className="stat-card requests-card">
              <h3>Requests</h3>
              <div className="request-list">
                <div className="request-item">
                  <p>Booking Request from Jojo - Jan 4, 3PM</p>
                  <button className="view-btn">View</button>
                </div>
                <div className="request-item">
                  <p>Booking Request from Tomas - Jan 10, 3PM</p>
                  <button className="view-btn">View</button>
                </div>
                <div className="request-item">
                  <p>Booking Request from Kenzo - Jan 8, 3PM</p>
                  <button className="view-btn">View</button>
                </div>
              </div>
            </div>
          </div>

          {/* Middle Content Row */}
          <div className="content-grid">
            {/* Recent Reviews */}
            <div className="content-card reviews-card">
              <h3>Recent Reviews</h3>
              <div className="reviews-list">
                <div className="review-item">
                  <div className="stars">⭐⭐⭐⭐⭐</div>
                  <p>3 days ago</p>
                </div>
                <div className="review-item">
                  <div className="stars">⭐⭐⭐⭐⭐</div>
                  <p>5 days ago</p>
                </div>
                <div className="review-item">
                  <div className="stars">⭐⭐⭐⭐</div>
                  <p>1 week ago</p>
                </div>
              </div>
            </div>

            {/* Today's Schedule */}
            <div className="content-card schedule-card">
              <h3>Today's Schedule</h3>
              <div className="schedule-list">
                <div className="schedule-item">
                  <span className="time">10:00 AM</span>
                  <span className="event">Client meeting</span>
                </div>
                <div className="schedule-item">
                  <span className="time">2:30 PM</span>
                  <span className="event">Consultation</span>
                </div>
              </div>
            </div>

            {/* Activity Summary */}
            <div className="content-card activity-card">
              <h3>Activity Summary</h3>
              <div className="activity-stats">
                <div className="activity-item">
                  <span className="label">Bookings This Week</span>
                  <span className="value">1</span>
                </div>
                <div className="activity-item">
                  <span className="label">Cancelled</span>
                  <span className="value">1</span>
                </div>
                <div className="activity-item">
                  <span className="label">Rescheduled</span>
                  <span className="value">2</span>
                </div>
              </div>
            </div>

            {/* Bookings Summary */}
            <div className="content-card summary-card">
              <h3>Bookings Summary</h3>
              <div className="chart-placeholder">
                <div className="chart-bars">
                  <div className="bar" style={{height: '60%'}}></div>
                  <div className="bar" style={{height: '80%'}}></div>
                  <div className="bar" style={{height: '40%'}}></div>
                  <div className="bar" style={{height: '90%'}}></div>
                  <div className="bar" style={{height: '70%'}}></div>
                </div>
                <div className="chart-labels">
                  <span>Aug</span>
                  <span>Sep</span>
                  <span>Oct</span>
                  <span>Nov</span>
                  <span>Dec</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default FreelanceDashboardPage;