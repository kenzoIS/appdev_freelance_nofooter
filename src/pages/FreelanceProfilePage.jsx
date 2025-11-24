import React, { useState } from 'react';
import MainSidebarFreelance from '../components/MainSidebarFreelance';
import MainNavbar from '../components/MainNavbar';
import './FreelanceProfilePage.css';

const FreelanceProfilePage = () => {
  const [portfolioItems, setPortfolioItems] = useState([]);
  const [services, setServices] = useState([
    { id: 1, name: 'Web Development Consultation', price: '₱7,500' },
    { id: 2, name: 'Full Website Creation', price: '₱12,000' }
  ]);
  const [availability, setAvailability] = useState(Array(42).fill(false));

  const handleAddPortfolio = () => {
    const newItem = {
      id: Date.now(),
      title: `Project ${portfolioItems.length + 1}`,
      description: 'New portfolio item'
    };
    setPortfolioItems([...portfolioItems, newItem]);
  };

  const handleAddService = () => {
    const newService = {
      id: Date.now(),
      name: 'New Service',
      price: '₱0'
    };
    setServices([...services, newService]);
  };

  const handleEditProfile = () => {
    alert('Edit Profile functionality would open a form here!');
  };

  const toggleAvailability = (index) => {
    const newAvailability = [...availability];
    newAvailability[index] = !newAvailability[index];
    setAvailability(newAvailability);
  };

  const daysOfWeek = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];
  const calendarDays = Array.from({ length: 42 }, (_, i) => i + 1);

  return (
    <>
      <MainNavbar />
      <div className="profile-page">
        <MainSidebarFreelance />
        
        <div className="profile-content">
          {/* Header Section */}
          <div className="profile-header">
            <div className="profile-main-info">
              <div className="profile-avatar-section">
                <div className="profile-avatar-large">
                  <span className="avatar-initials">AJ</span>
                </div>
                <div className="profile-basic-info">
                  <h1>Adrian Julian</h1>
                  <p className="profile-role">Web Designer</p>
                  <p className="profile-age">40</p>
                </div>
              </div>
              <p className="profile-tagline">
                A passionate web-designer specializing in ideas, ergonomics, and user-centered designs.
              </p>
              <button className="edit-profile-btn" onClick={handleEditProfile}>
                EDIT PROFILE
              </button>
            </div>
          </div>

          <div className="profile-grid">
            {/* Left Column */}
            <div className="left-column">
              {/* About Me Section */}
              <div className="profile-section">
                <h2>About me</h2>
                <div className="about-content">
                  <p>
                    I create visually appealing and functional websites that focus on great user experience. 
                    With a strong attention to detail and a love for modern design, I help clients bring 
                    their ideas to life through efficient, high-quality work.
                  </p>
                </div>
              </div>

              {/* Skills Section */}
              <div className="profile-section">
                <h2>Skills</h2>
                <div className="skills-grid">
                  <span className="skill-tag">CSS</span>
                  <span className="skill-tag">Javascript</span>
                  <span className="skill-tag">HTML</span>
                  <span className="skill-tag">UI/UX</span>
                </div>
              </div>

              {/* Portfolio Section */}
              <div className="profile-section">
                <div className="section-header">
                  <h2>Portfolio</h2>
                  <button className="add-btn" onClick={handleAddPortfolio}>
                    + Add Item
                  </button>
                </div>
                <div className="portfolio-grid">
                  {portfolioItems.length === 0 ? (
                    <div className="empty-portfolio">
                      <p>No portfolio items yet. Click "Add Item" to get started!</p>
                    </div>
                  ) : (
                    portfolioItems.map(item => (
                      <div key={item.id} className="portfolio-item">
                        <div className="portfolio-placeholder">
                          <span>+</span>
                        </div>
                        <p>{item.title}</p>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>

            {/* Right Column */}
            <div className="right-column">
              {/* Services and Rates */}
              <div className="profile-section">
                <div className="section-header">
                  <h2>Services and Rates</h2>
                  <button className="add-btn" onClick={handleAddService}>
                    + Add Service
                  </button>
                </div>
                <div className="services-list">
                  {services.map(service => (
                    <div key={service.id} className="service-item">
                      <div className="service-info">
                        <h4>{service.name}</h4>
                        <span className="service-price">{service.price}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Availability Calendar */}
              <div className="profile-section">
                <h2>Availability</h2>
                <div className="calendar-container">
                  <div className="calendar-header">
                    {daysOfWeek.map(day => (
                      <div key={day} className="calendar-day-header">{day}</div>
                    ))}
                  </div>
                  <div className="calendar-grid">
                    {calendarDays.map((day, index) => (
                      <div
                        key={index}
                        className={`calendar-day ${availability[index] ? 'available' : ''} ${
                          day > 31 ? 'empty' : ''
                        }`}
                        onClick={() => day <= 31 && toggleAvailability(index)}
                      >
                        {day <= 31 ? day : ''}
                      </div>
                    ))}
                  </div>
                  <div className="calendar-legend">
                    <div className="legend-item">
                      <div className="legend-color available"></div>
                      <span>Available</span>
                    </div>
                    <div className="legend-item">
                      <div className="legend-color"></div>
                      <span>Unavailable</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default FreelanceProfilePage;