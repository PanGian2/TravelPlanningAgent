import { Container } from "react-bootstrap";
import { Outlet } from "react-router-dom";

export default function BookingLayout() {
  return (
    <Container>
      <Outlet />
    </Container>
  );
}
