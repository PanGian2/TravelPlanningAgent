import { useState } from "react";
import Alert from "react-bootstrap/Alert";

function CustomAlert({ color, message }) {
  const [show, setShow] = useState(true);

  if (show) {
    return (
      <Alert
        variant={color}
        onClose={() => setShow(false)}
        className="mt-3"
        dismissible
      >
        <Alert.Heading>{message}</Alert.Heading>
      </Alert>
    );
  }
}

export default CustomAlert;
