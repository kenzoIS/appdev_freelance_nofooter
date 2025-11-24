import React from "react";
import {
  Container,
  Row,
  Col,
  Card,
  Tabs,
  Tab,
  Form,
  Button,
  InputGroup,
} from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import MainNavbar from "../components/MainNavbar"; // Import MainNavbar
import "./LogInPage.css";
import MainFooter from '../components/MainFooter';

const LoginPage = () => {
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    // After successful login, navigate to the Freelance Dashboard
    navigate("/freelance-dashboard");  // Redirect to Freelance Dashboard
  };

  const handleSignup = (e) => {
    e.preventDefault();
    // TODO: add signup logic later
    navigate("/profile");
  };

  return (
    <>
      <MainNavbar /> {/* MainNavbar added here */}

      <div className="login-page">
        <Container className="login-container">
          <Row className="justify-content-center">
            <Col xs={12}>
              <Card className="shadow-lg login-card">
                <Card.Body className="login-card-body">
                  <Tabs
                    defaultActiveKey="login"
                    id="freelancer-auth-tabs"
                    className="mb-4 auth-tabs"
                    justify
                  >
                    {/* LOG IN TAB */}
                    <Tab eventKey="login" title="LOG IN">
                      <Form onSubmit={handleLogin}>
                        <InputGroup className="mb-3 rounded-pill bg-light input-pill">
                          <InputGroup.Text className="bg-transparent border-0">
                            <i className="fa-regular fa-envelope text-muted" />
                          </InputGroup.Text>
                          <Form.Control
                            type="text"
                            placeholder="Email or Username"
                            className="border-0 bg-transparent"
                          />
                        </InputGroup>

                        <InputGroup className="mb-2 rounded-pill bg-light input-pill">
                          <InputGroup.Text className="bg-transparent border-0">
                            <i className="fa-solid fa-lock text-muted" />
                          </InputGroup.Text>
                          <Form.Control
                            type="password"
                            placeholder="Password"
                            className="border-0 bg-transparent"
                          />
                        </InputGroup>

                        <div className="text-center mb-3">
                          <a href="#" className="forgot-link">
                            Forgot password?
                          </a>
                        </div>

                        <Button
                          type="submit"
                          variant="info"
                          className="w-100 rounded-pill py-2 mb-3 login-btn"
                        >
                          LOG IN
                        </Button>

                        <div className="d-flex align-items-center justify-content-between gap-2 flex-wrap social-row">
                          <Button
                            variant="outline-dark"
                            className="flex-grow-1 rounded-pill d-flex align-items-center justify-content-center social-btn"
                          >
                            <i className="fa-brands fa-google me-2" />
                            Log in with Google
                          </Button>

                          <span className="or-span text-muted">or</span>

                          <Button
                            variant="outline-dark"
                            className="flex-grow-1 rounded-pill d-flex align-items-center justify-content-center social-btn"
                          >
                            <i className="fa-brands fa-facebook-f me-2 fb-icon" />
                            Log in with Facebook
                          </Button>
                        </div>
                      </Form>
                    </Tab>

                    {/* SIGN UP TAB */}
                    <Tab eventKey="signup" title="SIGN UP">
                      <Form onSubmit={handleSignup} className="mt-4">
                        {/* Full Name */}
                        <InputGroup className="mb-3 rounded-pill bg-light input-pill">
                          <InputGroup.Text className="bg-transparent border-0">
                            <i className="fa-solid fa-user text-muted" />
                          </InputGroup.Text>
                          <Form.Control
                            type="text"
                            placeholder="Full Name"
                            className="border-0 bg-transparent"
                          />
                        </InputGroup>

                        {/* Email / Username */}
                        <InputGroup className="mb-3 rounded-pill bg-light input-pill">
                          <InputGroup.Text className="bg-transparent border-0">
                            <i className="fa-regular fa-envelope text-muted" />
                          </InputGroup.Text>
                          <Form.Control
                            type="text"
                            placeholder="Email or Username"
                            className="border-0 bg-transparent"
                          />
                        </InputGroup>

                        {/* Password */}
                        <InputGroup className="mb-3 rounded-pill bg-light input-pill">
                          <InputGroup.Text className="bg-transparent border-0">
                            <i className="fa-solid fa-lock text-muted" />
                          </InputGroup.Text>
                          <Form.Control
                            type="password"
                            placeholder="Password"
                            className="border-0 bg-transparent"
                          />
                        </InputGroup>

                        {/* Confirm Password */}
                        <InputGroup className="mb-3 rounded-pill bg-light input-pill">
                          <InputGroup.Text className="bg-transparent border-0">
                            <i className="fa-solid fa-lock text-muted" />
                          </InputGroup.Text>
                          <Form.Control
                            type="password"
                            placeholder="Confirm Password"
                            className="border-0 bg-transparent"
                          />
                        </InputGroup>

                        <Button
                          type="submit"
                          variant="info"
                          className="w-100 rounded-pill py-2 mb-3 signup-btn"
                        >
                          SIGN UP
                        </Button>

                        <div className="d-flex align-items-center justify-content-center gap-2 signup-social-row">
                          <span className="text-muted">or</span>
                          <Button
                            variant="outline-dark"
                            className="rounded-pill d-flex align-items-center justify-content-center social-btn"
                          >
                            <span>Sign up with Facebook</span>
                            <span className="ms-2">
                              <i className="fa-brands fa-facebook-f fb-icon" />
                            </span>
                          </Button>
                        </div>
                      </Form>
                    </Tab>
                  </Tabs>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
      </div>
      <MainFooter />
    </>
  );
};

export default LoginPage;
