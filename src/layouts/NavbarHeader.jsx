import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import Button from "react-bootstrap/Button";
import { NavLink } from "react-router-dom";

export default function NavbarHeader({ user }) {
  return (
    <Navbar
      collapseOnSelect
      expand="lg"
      bg="dark"
      data-bs-theme="dark"
      className="px-5 fs-6"
    >
      <Navbar.Brand>
        <NavLink to={"/home"} className="text-decoration-none nav-link">
          Odyssey
        </NavLink>
      </Navbar.Brand>
      <Navbar.Toggle aria-controls="responsive-navbar-nav" />
      <Navbar.Collapse id="responsive-navbar-nav">
        <Nav className="me-auto mt-1">
          <NavLink
            to="/home"
            className={`nav-link ${({ isActive }) =>
              isActive ? "active" : ""} text-decoration-none`}
          >
            Home
          </NavLink>
          <NavLink
            to="/trips/new"
            className={`nav-link ${({ isActive }) =>
              isActive ? "active" : ""} text-decoration-none`}
          >
            New Trip
          </NavLink>
        </Nav>
        {!user && (
          <Nav>
            <Button
              variant="light"
              href="/signup"
              className="text-decoration-none"
            >
              Login
            </Button>
          </Nav>
        )}
        {user && (
          <Nav>
            <Button
              variant="light"
              href="/signout"
              className="text-decoration-none"
            >
              Logout
            </Button>
          </Nav>
        )}
      </Navbar.Collapse>
    </Navbar>
  );
}
