import { useState } from "react";
import { Modal, Button, Form } from "react-bootstrap";
import { Form as RouterForm, useParams, useSubmit } from "react-router-dom";

export default function FlightModal({ show, error, handleClose }) {
  const { tripId } = useParams();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    intent: "addFlight",
    step: step,
    flight_number: "",
    departure_date: "",
    departure_time: "",
    arrival_time: "",
    origin: "",
    origin_code: "",
    destination: "",
    destination_code: "",
    trip_id: parseInt(tripId),
  });
  const [inputError, setInputError] = useState({});
  const submit = useSubmit();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const clearForm = () => {
    setFormData({
      intent: "addFlight",
      step: step,
      flight_number: "",
      departure_date: "",
      departure_time: "",
      arrival_time: "",
      origin: "",
      origin_code: "",
      destination: "",
      destination_code: "",
      trip_id: parseInt(tripId),
    });
    setInputError({});
  };

  const isStepComplete = (requiredFields) => {
    return requiredFields.every((field) => {
      const fieldValue = formData[field]?.trim();
      return fieldValue !== undefined && fieldValue !== "";
    }); // Check for both undefined and empty string});
  };

  // Handle submit
  const handleSubmit = (event) => {
    event.preventDefault();

    const firstStepFields = ["flight_number", "departure_date"];
    if (step === 1 && !isStepComplete(firstStepFields)) {
      let newInputError = {};
      firstStepFields.forEach((field) => {
        if (!formData[field]?.trim()) {
          newInputError[field] = true; // Mark the specific field as having an error
        }
      });

      setInputError(newInputError); // Update the inputError state

      if (Object.keys(newInputError).length > 0) {
        return; // Prevent moving to the next step if there are errors
      }
    }
    handleClose();
    submit(formData, {
      method: "post",
      action: "/trips/" + tripId,
    });
    clearForm();
  };

  const handleNext = (event) => {
    const requiredFields = {
      1: ["flight_number", "departure_date"],
      2: ["departure_time", "origin", "origin_code"],
      3: ["arrival_time", "destination", "destination_code"],
    };
    const stepFields = requiredFields[step];

    if (!isStepComplete(stepFields)) {
      let newInputError = {};
      requiredFields[step].forEach((field) => {
        if (!formData[field]?.trim()) {
          newInputError[field] = true; // Mark the specific field as having an error
        }
      });

      setInputError(newInputError); // Update the inputError state

      if (Object.keys(newInputError).length > 0) {
        return; // Prevent moving to the next step if there are errors
      }
    }
    if (step === 3) {
      handleSubmit(event);
    } else {
      formData["step"] = step + 1;
      setStep(step + 1);
    }
  };

  return (
    <Modal show={show} onHide={handleClose} centered>
      <Modal.Header closeButton className="text-bg-dark">
        <Modal.Title>
          {error ? error.message : "Enter Flight Details"}
        </Modal.Title>
      </Modal.Header>
      <Modal.Body className="bg-secondary-subtle">
        <RouterForm id="flightForm">
          {step === 1 && (
            <>
              <Form.Group>
                <Form.Label>Flight Number</Form.Label>
                <Form.Control
                  type="text"
                  placeholder="Enter flight number (e.g. AA100)"
                  name="flight_number"
                  value={formData?.flight_number}
                  onChange={handleChange}
                />
                {inputError["flight_number"] && (
                  <Form.Text className="text-danger">
                    This field is required.
                  </Form.Text>
                )}
              </Form.Group>
              <Form.Group className="mt-3">
                <Form.Label>Departure Date</Form.Label>
                <Form.Control
                  type="date"
                  name="departure_date"
                  value={formData?.departure_date}
                  onChange={handleChange}
                />
                {inputError["departure_date"] && (
                  <Form.Text className="text-danger">
                    This field is required.
                  </Form.Text>
                )}
              </Form.Group>
              <input
                type="hidden"
                name="step"
                value={step}
                onChange={handleChange}
              />
            </>
          )}
          {step === 2 && (
            <>
              <Form.Group>
                <Form.Label>Departure Time</Form.Label>
                <Form.Control
                  type="time"
                  placeholder="Enter the departure time (e.g. 09:15)"
                  name="departure_time"
                  value={formData?.departure_time}
                  onChange={handleChange}
                />
                {inputError["departure_time"] && (
                  <Form.Text className="text-danger">
                    This field is required.
                  </Form.Text>
                )}
              </Form.Group>
              <Form.Group className="mt-3">
                <Form.Label>Origin</Form.Label>
                <Form.Control
                  type="text"
                  placeholder="Enter the place from where the flight is departing (eg. Athens)"
                  name="origin"
                  value={formData?.origin}
                  onChange={handleChange}
                />
                {inputError["origin"] && (
                  <Form.Text className="text-danger">
                    This field is required.
                  </Form.Text>
                )}
              </Form.Group>
              <Form.Group className="mt-3">
                <Form.Label>Origin Code</Form.Label>
                <Form.Control
                  type="text"
                  placeholder="Enter the code from where the flight is departing (eg. ATH)"
                  value={formData?.origin_code}
                  onChange={handleChange}
                  name="origin_code"
                />
                {inputError["origin_code"] && (
                  <Form.Text className="text-danger">
                    This field is required.
                  </Form.Text>
                )}
              </Form.Group>
            </>
          )}
          {step === 3 && (
            <>
              <Form.Group>
                <Form.Label>Arrival Time</Form.Label>
                <Form.Control
                  type="time"
                  placeholder="Enter the arrival time (e.g. 11:30)"
                  name="arrival_time"
                  value={formData?.arrival_time}
                  onChange={handleChange}
                />
                {inputError["arrival_time"] && (
                  <Form.Text className="text-danger">
                    This field is required.
                  </Form.Text>
                )}
              </Form.Group>
              <Form.Group className="mt-3">
                <Form.Label>Destination</Form.Label>
                <Form.Control
                  type="text"
                  placeholder="Enter the place where the flight will arrive (eg. Paris)"
                  name="destination"
                  value={formData?.destination}
                  onChange={handleChange}
                />
                {inputError["destination"] && (
                  <Form.Text className="text-danger">
                    This field is required.
                  </Form.Text>
                )}
              </Form.Group>
              <Form.Group className="mt-3">
                <Form.Label>Destination Code</Form.Label>
                <Form.Control
                  type="text"
                  placeholder="Enter the code of the place where the flight will arrive (eg. CDG)"
                  name="destination_code"
                  value={formData?.destination_code}
                  onChange={handleChange}
                />
                {inputError["destination_code"] && (
                  <Form.Text className="text-danger">
                    This field is required.
                  </Form.Text>
                )}
              </Form.Group>
            </>
          )}
        </RouterForm>
      </Modal.Body>
      <Modal.Footer className="bg-secondary-subtle">
        <Button
          variant="secondary"
          onClick={() => {
            clearForm();
            handleClose();
          }}
        >
          Close
        </Button>
        <Button
          variant="dark"
          onClick={(event) => (error ? handleNext(event) : handleSubmit(event))}
          form="flightForm"
        >
          {!error ? "Submit" : step < 3 ? "Next" : "Submit"}
        </Button>
      </Modal.Footer>
    </Modal>
  );
}
