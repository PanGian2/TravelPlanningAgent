import { Container } from "react-bootstrap";
import { Outlet } from "react-router-dom";

export default function TripLayout() {
  return (
    <Container>
      <Outlet />
    </Container>
  );
}
