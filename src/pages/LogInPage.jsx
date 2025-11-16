import React from 'react';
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
} from 'react-bootstrap';

const LoginPage = () => {
  return (
    <>
      <Container className="py-5">
        <Row className="justify-content-center">
          <Col xs={12} md={8} lg={5}>
            <Card className="shadow-lg login-card">
              <Card.Body className="p-4">
                <Tabs
                  defaultActiveKey="login"
                  id="auth-tabs"
                  className="mb-4 auth-tabs"
                  justify
                >
                  <Tab eventKey="login" title="LOG IN">
                    <Form>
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
                          <span>Log in with Google</span>
                        </Button>

                        <span className="or-span text-muted">or</span>

                        <Button
                          variant="outline-dark"
                          className="flex-grow-1 rounded-pill d-flex align-items-center justify-content-center social-btn"
                        >
                          <i className="fa-brands fa-facebook-f me-2 fb-icon" />
                          <span>Log in with Facebook</span>
                        </Button>
                      </div>
                    </Form>
                  </Tab>

                  <Tab eventKey="signup" title="SIGN UP">
                    {/* Placeholder – you can create a full sign-up form here */}
                    <div className="mt-4 text-center text-muted">
                      Sign up form coming soon.
                    </div>
                  </Tab>
                </Tabs>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>

      <div className="bottom-bar" />
    </>
  );
};

export default LoginPage;
