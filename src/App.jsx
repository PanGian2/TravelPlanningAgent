import "./App.css";
import { Outlet, useLocation } from "react-router-dom";
import NavbarHeader from "./layouts/NavbarHeader";
import { useAuth } from "./AuthProvider";
import LandingNavbar from "./layouts/LandingNavbar";

function App() {
  const { user } = useAuth();
  const location = useLocation();
  const isLandingPage = location.pathname === "/";
  return (
    <>
      <header>
        {isLandingPage ? <LandingNavbar /> : <NavbarHeader user={user} />}
      </header>
      <main>
        <Outlet />
      </main>
    </>
  );
}

export default App;
