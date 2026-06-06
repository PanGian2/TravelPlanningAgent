import { Container, Button, Row, Col, Card } from "react-bootstrap";
import { Link, useLocation } from "react-router-dom";
import "../../styles/LandingPage.css";
import { useEffect, useState } from "react";
import CustomAlert from "../../components/CustomAlert";

export default function LandingPage() {
  const location = useLocation();
  const [flashMessage, setFlashMessage] = useState(null);

  useEffect(() => {
    if (location.state && location.state.message) {
      setFlashMessage({
        color: location.state.color,
        message: location.state.message,
      });
    }
  }, [location]);

  return (
    <div>
      <section className="hero-section">
        <Container
          className="text-center text-white bg-dark py-2"
          style={{ "--bs-bg-opacity": 0.75 }}
        >
          <Row>
            <Col>
              <h1 className="mb-2">
                Welcome to Odyssey, Your Ultimate Travel Companion
              </h1>
            </Col>
          </Row>
        </Container>
      </section>
      <Container>
        {flashMessage && (
          <CustomAlert
            color={flashMessage.color}
            message={flashMessage.message}
          />
        )}

        <Row as={"section"} className="text-center my-5">
          <Col>
            <h2 className="mb-3">About Us</h2>
            <p>
              Our intelligent chatbot, Odysseus, is here to help you with all
              your travel needs. From booking flights to finding the best local
              attractions, Odysseus has got you covered.
            </p>
          </Col>
        </Row>
        <Row as={"section"} className="my-5 text-center">
          <Col md={4}>
            <Card className="h-100">
              <Card.Body>
                <Card.Title>Booking</Card.Title>
                <Card.Text>Book flights, hotels, and more with ease.</Card.Text>
              </Card.Body>
            </Card>
          </Col>
          <Col md={4}>
            <Card className="h-100">
              <Card.Body>
                <Card.Title>Trip Planning</Card.Title>
                <Card.Text>
                  Plan your itinerary and activities efficiently.
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>
          <Col md={4}>
            <Card>
              <Card.Body>
                <Card.Title>Destination Information</Card.Title>
                <Card.Text>
                  Get detailed information about your travel destinations.
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>
        </Row>
        <section className="mb-3">
          <h2 className="text-center mb-3">How It Works</h2>
          <Row className="gx-2 gy-1 justify-content-evenly">
            <Col md={3}>
              <div className="border rounded px-2 py-1 h-100">
                <h3 className="fs-4">Step 1</h3>
                <p>Sign up and create your travel profile.</p>
              </div>
            </Col>
            <Col md={3}>
              <div className="border rounded px-2 py-1">
                <h3 className="fs-4">Step 2</h3>
                <p>Book your trip or register your already booked trip.</p>
              </div>
            </Col>
            <Col md={3}>
              <div className="border rounded px-2 py-1">
                <h3 className="fs-4">Step 3</h3>
                <p>Start planning your trip with the help of Odysseus</p>
              </div>
            </Col>
            <Col md={3}>
              <div className="border rounded px-2 py-1">
                <h3 className="fs-4">Step 4</h3>
                <p>
                  Enjoy your journey with real-time assistance from Odysseus.
                </p>
              </div>
            </Col>
          </Row>
        </section>
        <section className="text-center mb-5">
          <h2 className="fs-4 text-center mb-2">
            So, what are you waiting for? Start planning your next adventure
            today!
          </h2>
          <Link to="/signup">
            <Button variant="dark">Signup Now!</Button>
          </Link>
        </section>
      </Container>
    </div>
  );
}
