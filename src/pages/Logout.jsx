import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import supabase from "../controller/supabase";

export default function Logout() {
  const navigate = useNavigate();

  useEffect(() => {
    const signOut = async () => {
      try {
        const { error, status } = await supabase.auth.signOut();
        if (error) throw { error, status };
        navigate("/", {
          state: { message: "Logged out successfully", color: "success" },
        });
      } catch (error) {
        console.log(error);

        navigate("/home", {
          state: { message: error.message, color: "danger" },
        });
      }
    };

    signOut(); // Call the async function
  }, [navigate]);

  return null;
}
