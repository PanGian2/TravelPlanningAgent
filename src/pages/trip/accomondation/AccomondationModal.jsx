import { useEffect, useState } from "react";
import { Modal, Button, Form } from "react-bootstrap";
import { Form as RouterForm, useSubmit } from "react-router-dom";
import DateRangePicker from "rsuite/DateRangePicker";

export default function AccomondationModal({ show, handleClose }) {
  const [address, setAddress] = useState("");
  const [selectedDates, setSelectedDates] = useState([]);
  const [departureDate, setDepartureDate] = useState("");
  const [returnDate, setReturnDate] = useState("");
  const [inputError, setInputError] = useState({});

  const submit = useSubmit();

  const handleSubmit = (event) => {
    event.preventDefault();
    const errors = {};
    if (!address) {
      errors.address = "Address is required";
    }
    if (selectedDates.length === 0) {
      errors.date = "Date range is required";
    }

    setInputError(errors);
    if (Object.keys(errors).length > 0) {
      return;
    }
    submit(event.currentTarget, { method: "post" });
    handleClose();
  };

  useEffect(() => {
    if (show) {
      setAddress("");
      setSelectedDates([]);
      setInputError({});
    }
  }, [show]);

  return (
    <Modal show={show} onHide={handleClose} centered>
      <Modal.Header closeButton className="text-bg-dark">
        <Modal.Title>Enter Accomondation Details</Modal.Title>
      </Modal.Header>
      <Modal.Body className="bg-secondary-subtle">
        <RouterForm id="accomondationForm" method="post">
          <Form.Group>
            <Form.Label>Address</Form.Label>
            <Form.Control
              type="text"
              placeholder="Enter the full address"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              name="address"
            />
            {inputError.address && (
              <Form.Text className="text-danger">
                {inputError.address}
              </Form.Text>
            )}
          </Form.Group>
          <Form.Group className="mt-3">
            <DateRangePicker
              placeholder="Select Date Range"
              onChange={(dates) => {
                setSelectedDates(dates);
                setDepartureDate(dates[0].toISOString());
                setReturnDate(dates[1].toISOString());
              }}
              value={selectedDates}
              style={{ width: "100%" }}
              className="acc_date_picker"
              placement="topStart"
            />
            {inputError.date && (
              <Form.Text className="text-danger">{inputError.date}</Form.Text>
            )}

            <input type="hidden" name="departure_date" value={departureDate} />
            <input type="hidden" name="return_date" value={returnDate} />
          </Form.Group>
        </RouterForm>
      </Modal.Body>
      <Modal.Footer className="bg-secondary-subtle">
        <Button variant="secondary" onClick={handleClose}>
          Close
        </Button>
        <Button
          type="submit"
          name="intent"
          value="addAccomondation"
          form="accomondationForm"
          variant="dark"
          onClick={(event) => handleSubmit(event)}
        >
          Submit
        </Button>
      </Modal.Footer>
    </Modal>
  );
}
