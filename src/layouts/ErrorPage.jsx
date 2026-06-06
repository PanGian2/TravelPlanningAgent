import { Container, Row, Col, Button } from "react-bootstrap";
import { useNavigate, useRouteError } from "react-router-dom";

const ErrorPage = () => {
  const error = useRouteError(); // Retrieves the error thrown
  const navigate = useNavigate();

  const errorMessage =
    error?.status === 404 ? "Page Not Found" : "Something Went Wrong";
  let errorDescription;
  error?.status === 404
    ? "Oops! It looks like that the page you're looking for doesn't exist or has been moved."
    : "An unexpected error has occurred. We're working on fixing it!";

  // Handle redirect to home page
  const goHome = () => {
    navigate("/home");
  };

  // Handle redirect to previous page
  const goBack = () => {
    navigate(-1);
  };

  return (
    <Container className="text-center" style={{ padding: "80px 0" }}>
      <Row>
        <Col>
          <h1 style={{ fontSize: "4rem", fontWeight: "700", color: "#dc3545" }}>
            {error?.status || "500"}
          </h1>
          <h2>{errorMessage}</h2>
          <p className="lead">{errorDescription}</p>
          <div className="mt-4">
            <Button variant="primary" className="me-2" onClick={goHome}>
              Go to Homepage
            </Button>
            <Button variant="outline-secondary" onClick={goBack}>
              Go Back
            </Button>
          </div>
        </Col>
      </Row>
    </Container>
  );
};

export default ErrorPage;
