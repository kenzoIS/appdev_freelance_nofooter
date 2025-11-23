import React from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';
import './AdminPage.css';
import MainNavbar from "../components/MainNavbar";

const AdminPage = () => {
  return (
    <>
    <MainNavbar />
    <div className="admin-page">
      <Container fluid>
        <Row>
          {/* LEFT SIDEBAR */}
          <Col md={3} className="admin-sidebar d-none d-md-flex flex-column">
            <div className="admin-sidebar-header">
              <div className="admin-avatar-circle">
                <span className="admin-avatar-initials">AJ</span>
              </div>
              <div className="admin-avatar-text">
                <div className="admin-avatar-name">Adrian Julian</div>
                <div className="admin-avatar-role">Admin</div>
              </div>
            </div>

            <nav className="admin-sidebar-menu">
              <button className="admin-menu-item active">
                <i className="fa-solid fa-gauge-high" />
                <span>Overview</span>
              </button>
              <button className="admin-menu-item">
                <i className="fa-regular fa-user" />
                <span>Profiles</span>
              </button>
              <button className="admin-menu-item">
                <i className="fa-solid fa-id-card" />
                <span>Freelancer Verification</span>
              </button>
              <button className="admin-menu-item">
                <i className="fa-solid fa-file-lines" />
                <span>System Logs</span>
              </button>
              <button className="admin-menu-item">
                <i className="fa-solid fa-clock-rotate-left" />
                <span>History</span>
              </button>
              <button className="admin-menu-item">
                <i className="fa-regular fa-bell" />
                <span>Notifications</span>
              </button>
              <button className="admin-menu-item">
                <i className="fa-solid fa-gear" />
                <span>Settings</span>
              </button>
            </nav>
          </Col>

          {/* MAIN CONTENT */}
          <Col xs={12} md={9} className="admin-main">
            <Row>
              <Col xs={12}>
                <h2 className="admin-section-title">Administrator Dashboard</h2>
              </Col>
            </Row>

            {/* TOP ROW: STATS + CHART */}
            <Row className="align-items-stretch mb-4">
              <Col md={8}>
                <Row className="g-3">
                  <Col md={4}>
                    <Card className="admin-stat-card">
                      <Card.Body>
                        <div className="admin-stat-label">Total Users</div>
                        <div className="admin-stat-value">1807</div>
                      </Card.Body>
                    </Card>
                  </Col>
                  <Col md={4}>
                    <Card className="admin-stat-card">
                      <Card.Body>
                        <div className="admin-stat-label">Active Bookings</div>
                        <div className="admin-stat-value">7245</div>
                      </Card.Body>
                    </Card>
                  </Col>
                  <Col md={4}>
                    <Card className="admin-stat-card">
                      <Card.Body>
                        <div className="admin-stat-label">New Signups</div>
                        <div className="admin-stat-value">253</div>
                      </Card.Body>
                    </Card>
                  </Col>
                </Row>
              </Col>

              <Col md={4} className="mt-3 mt-md-0">
                <Card className="admin-chart-card">
                  <Card.Body>
                    <div className="admin-chart-header">
                      User Growth (Last 30 Days)
                    </div>
                    {/* Simple placeholder chart */}
                    <div className="admin-chart-placeholder">
                      <div className="admin-chart-line" />
                    </div>
                  </Card.Body>
                </Card>
              </Col>
            </Row>

            {/* SECOND ROW: ACTIVITY FEED + SIDE CARDS */}
            <Row className="align-items-start">
              <Col md={8} className="mb-4">
                <h3 className="admin-subtitle">Recent Activity Feed</h3>

                <Card className="admin-activity-card">
                  <Card.Body className="d-flex align-items-center">
                    <div className="admin-activity-icon">
                      <i className="fa-regular fa-user" />
                    </div>
                    <div className="admin-activity-text">
                      Carlos Gambol cancelled a booking
                    </div>
                  </Card.Body>
                </Card>

                <Card className="admin-activity-card">
                  <Card.Body className="d-flex align-items-center">
                    <div className="admin-activity-icon">
                      <i className="fa-regular fa-user" />
                    </div>
                    <div className="admin-activity-text">
                      5 New people applied to be a freelancer
                    </div>
                  </Card.Body>
                </Card>
              </Col>

              <Col md={4} className="mb-4">
                <Card className="admin-side-card mb-3">
                  <Card.Body>
                    <div className="admin-side-title">Pending Actions</div>
                    <div className="admin-side-item">
                      <div className="admin-side-icon">
                        <i className="fa-regular fa-user" />
                      </div>
                      <div className="admin-side-text">
                        Thomas M. is waiting for account to be approved
                      </div>
                    </div>
                  </Card.Body>
                </Card>

                <Card className="admin-side-card">
                  <Card.Body>
                    <div className="admin-side-title">Support Tickets</div>
                    <div className="admin-side-item">
                      <div className="admin-side-icon">
                        <i className="fa-regular fa-envelope" />
                      </div>
                      <div className="admin-side-text">
                        Scherlyn T. has submitted a ticket
                      </div>
                    </div>
                  </Card.Body>
                </Card>
              </Col>
            </Row>
          </Col>
        </Row>
      </Container>
    </div>
    </>
  );
};

export default AdminPage;
