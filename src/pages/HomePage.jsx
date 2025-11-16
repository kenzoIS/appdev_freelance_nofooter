import React from 'react';
import { Container, Row, Col, Button, Image } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import heroImg from '../assets/page1.jpg'; // adjust path if different

const HomePage = () => {
  return (
    <>
      <section className="hero-section py-5 text-center">
        <Container>
          <h1 className="mb-5 hero-title">
            Find Your Perfect Freelance, Instantly
          </h1>

          <Row className="justify-content-center">
            <Col xs={12} md={8} lg={6} className="position-relative">
              <Image
                src={heroImg}
                alt="Freelancers"
                fluid
                className="hero-img rounded"
              />

              <div className="hero-button-row d-flex gap-3">
                <Button
                  as={Link}
                  to="/login"
                  variant="secondary"
                  size="lg"
                  className="rounded-pill px-4"
                >
                  Sign up
                </Button>
                <Button
                  variant="primary"
                  size="lg"
                  className="rounded-pill px-4"
                >
                  Browse Professionals
                </Button>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      <div className="bottom-bar" />
    </>
  );
};

export default HomePage;
