import { createContext, useContext, useEffect, useState } from "react";
import supabase from "./controller/supabase";
import { Spinner } from "react-bootstrap";

const AuthContext = createContext({ user: null });

const loadingSpinner = (
  <div className="text-center mt-5">
    <Spinner animation="border" role="status">
      <span className="visually-hidden">Loading...</span>
    </Spinner>
    <p className="mt-2 fs-4">Loading...</p>
  </div>
);

export const useAuth = () => {
  return useContext(AuthContext);
};

const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [session, setSession] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
      setUser(session?.user);
      setLoading(false);
    });

    return () => subscription.unsubscribe();
  }, []);

  return (
    <AuthContext.Provider value={{ user, session, loading }}>
      {!loading ? children : loadingSpinner}
    </AuthContext.Provider>
  );
};

export default AuthProvider;
