import {
  Link,
  useLoaderData,
  useLocation,
  useNavigate,
} from "react-router-dom";
import { getTripsByUserId } from "../../controller/trip";
import supabase from "../../controller/supabase";
import { useEffect, useState } from "react";
import { Button, Card, Col, Container, Row } from "react-bootstrap";
import CustomAlert from "../../components/CustomAlert";
import { formatDate } from "../../utils/formatDate";
import "../../styles/HomePage.css";

export const homepageLoader = async () => {
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return null;
  const { data, error, statusCode } = await getTripsByUserId(user.id);
  return { data, error, statusCode };
};

export default function HomePage() {
  const trips = useLoaderData();
  const navigate = useNavigate();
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

  // Handle error redirection using the `navigate` function
  useEffect(() => {
    if (trips.error) {
      // Assume if `data` is null, there was an error thrown in the loader
      navigate("/", {
        state: { message: trips.error, color: "danger" },
        statusCode: trips.statusCode,
        replace: true,
      });
    }
  }, [trips, navigate]);

  const upcomingTrips = trips.data
    ? trips.data
        .filter((trip) => new Date(trip.return_date) > new Date())
        .slice(0, 4)
    : [];

  return (
    <Container>
      {flashMessage && (
        <CustomAlert
          message={flashMessage.message}
          color={flashMessage.color}
        />
      )}
      <h1 className="text-center mt-3">Your Trips</h1>
      <section>
        <Row className="mt-4 align-items-center gy-3">
          <Col md={8}>
            <h2>Upcoming trips</h2>
          </Col>
          <Col md={4} className="text-md-end">
            <Link to="/trips/new" className="text-decoration-none">
              <Button variant="dark">Plan a new trip</Button>
            </Link>
          </Col>
        </Row>

        <Row className="mt-4">
          {upcomingTrips.length > 0 &&
            upcomingTrips.map((trip) => {
              const totalPeople =
                trip.num_adults + trip.num_children + trip.num_infants;
              return (
                <Col md={6} lg={3} key={trip.id}>
                  <Link
                    to={`/trips/${trip.id}`}
                    className="text-decoration-none"
                  >
                    <Card style={{ height: "300px", overflow: "hidden" }}>
                      <Card.Img
                        variant="top"
                        src={trip.destination_img}
                        alt={trip.destination}
                        className="destImg object-fit-cover"
                        style={{ height: "15em" }}
                      />

                      <Card.Body>
                        <Card.Title>{trip.destination}</Card.Title>
                        <Card.Text>
                          {formatDate(trip.depart_date)} -{" "}
                          {formatDate(trip.return_date)}{" "}
                          {totalPeople > 0 ? ` ~ ${totalPeople} people` : ""}
                        </Card.Text>
                      </Card.Body>
                    </Card>
                  </Link>
                </Col>
              );
            })}
          {upcomingTrips.length === 0 && (
            <h3 className="fs-5">No upcoming trips yet. Plan one now!</h3>
          )}
        </Row>
      </section>
      {trips.data && trips.data.length > 0 && (
        <section className="mb-3">
          <h2 className="mt-4">All Trips</h2>
          <Row className="mt-4 gy-2">
            {trips.data &&
              trips.data.map((trip) => {
                return (
                  <Col sm={4} lg={3} key={trip.id}>
                    <Link
                      to={`/trips/${trip.id}`}
                      className="text-decoration-none"
                    >
                      <Card style={{ height: "300px", overflow: "hidden" }}>
                        <Card.Img
                          variant="top"
                          src={trip.destination_img}
                          alt={trip.destination}
                          className="destImg object-fit-cover"
                          style={{ height: "14em" }}
                        />
                        <Card.Body>
                          <Card.Title>{trip.destination}</Card.Title>
                          <Card.Text>
                            {formatDate(trip.depart_date)} -{" "}
                            {formatDate(trip.return_date)}{" "}
                          </Card.Text>
                        </Card.Body>
                      </Card>
                    </Link>
                  </Col>
                );
              })}
          </Row>
        </section>
      )}
    </Container>
  );
}
