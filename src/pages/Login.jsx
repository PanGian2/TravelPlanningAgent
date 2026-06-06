import { Auth } from "@supabase/auth-ui-react";
import supabase from "../controller/supabase";
import { Card, Container } from "react-bootstrap";
import { useAuth } from "../AuthProvider";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

const supabaseClient = supabase;

export default function Login() {
  const customTheme = {
    default: {
      colors: {
        brand: "#a67c52", // Lighter warm brown for brand color
        brandAccent: "#d4a772", // Light, warm brown for accents
        brandButtonText: "#fffaf0", // Soft white for button text
        defaultButtonBackground: "#d4a772", // Warm beige for button backgrounds
        defaultButtonBackgroundHover: "#e3b98a", // Lighter beige on hover
        defaultButtonBorder: "#a67c52", // Warm light brown for button borders
        defaultButtonText: "#fff7e8", // Soft cream for button text
        dividerBackground: "#a67c52", // Light brown for dividers
        inputBackground: "#fff5e1", // Very light cream for inputs
        inputBorder: "#d4a772", // Soft brown for input borders
        inputBorderHover: "#e3b98a", // Lighter brown on hover
        inputBorderFocus: "#f2c89d", // Light orange-brown on focus
        inputText: "#5e3b2e", // Medium brown for input text
        inputLabelText: "#8b6d57", // Muted light brown for labels
        inputPlaceholder: "#b89a8b", // Soft beige for placeholder text
        messageText: "#5e3b2e", // Medium brown for message text
        messageTextDanger: "#c14949", // Warm red for danger messages
        anchorTextColor: "#a67c52", // Light warm brown for anchor text
        anchorTextHoverColor: "#d4a772", // Bright warm brown on hover
      },
      space: {
        spaceSmall: "4px",
        spaceMedium: "8px",
        spaceLarge: "16px",
        labelBottomMargin: "8px",
        anchorBottomMargin: "4px",
        emailInputSpacing: "4px",
        socialAuthSpacing: "4px",
        buttonPadding: "10px 15px",
        inputPadding: "10px 15px",
      },
      fontSizes: {
        baseBodySize: "14px",
        baseInputSize: "15px",
        baseLabelSize: "14px",
        baseButtonSize: "15px",
      },
      fonts: {
        bodyFontFamily: `ui-sans-serif, sans-serif`,
        buttonFontFamily: `ui-sans-serif, sans-serif`,
        inputFontFamily: `ui-sans-serif, sans-serif`,
        labelFontFamily: `ui-sans-serif, sans-serif`,
      },
      borderWidths: {
        buttonBorderWidth: "1px",
        inputBorderWidth: "1px",
      },
      radii: {
        borderRadiusButton: "4px",
        buttonBorderRadius: "4px",
        inputBorderRadius: "4px",
      },
    },
  };

  const navigate = useNavigate();
  const { user } = useAuth();

  useEffect(() => {
    if (user) {
      // Redirect to home page on sign-in
      navigate("/home", {
        state: { message: "Welcome back!", color: "success" },
      });
    }
  }, [user, navigate]);

  if (!user) {
    return (
      <Container className="d-flex align-self-center vh-100 justify-content-center">
        <Card className="px-3 bg-dark text-white my-auto w-75">
          <Card.Title className="text-center">
            <h1 className="fs-2">Sign In</h1>
          </Card.Title>
          <Card.Text>
            <Auth
              supabaseClient={supabaseClient}
              appearance={{
                theme: customTheme,
              }}
              providers={["google"]}
              redirectTo={`https://travelchatbot.onrender.com/home`}
            />
          </Card.Text>
        </Card>
      </Container>
    );
  }
}
