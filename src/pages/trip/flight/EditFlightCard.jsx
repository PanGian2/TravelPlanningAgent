import { Button, Card, Col, Form, Row } from "react-bootstrap";
import { getTime } from "../../../utils/formatDate";
import { useEffect, useRef, useState } from "react";
import TrashBin from "../../../assets/bi-trash.svg?react";

export default function EditFlightCard({
  item,
  toggleEditMode,
  onRemoveItem,
  onUpdateItem,
}) {
  const [formData, setFormData] = useState(item);
  const debounceTimeout = useRef();
  const cardRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (cardRef.current && !cardRef.current.contains(event.target)) {
        toggleEditMode(item.id);
      }
    };

    // Attach the event listener to the document
    document.addEventListener("mousedown", handleClickOutside);

    // Cleanup the event listener on component unmount
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [toggleEditMode, item.id]);

  const handleChange = async (e) => {
    let { name, value } = e.target;

    if (name === "departure_time" || name === "arrival_time") {
      const now = new Date();
      const [hours, minutes] = value.split(":").map(Number);
      value = new Date(
        now.getFullYear(),
        now.getMonth(),
        now.getDate(),
        hours,
        minutes
      );
      setFormData((prevData) => ({
        ...prevData,
        [name]: value,
      }));
    } else {
      setFormData((prevData) => ({
        ...prevData,
        [name]: value,
      }));
    }

    if (debounceTimeout.current) {
      clearTimeout(debounceTimeout.current);
    }
    debounceTimeout.current = setTimeout(async () => {
      const { error } = await onUpdateItem({ [name]: value }, item.id);
      if (error) {
        console.log(error);
      }
    }, 1000);
  };

  return (
    <Card
      className="mb-4 bg-secondary-subtle"
      style={{ border: "none" }}
      onClick={() => toggleEditMode(item.id)}
      ref={cardRef}
    >
      <Card.Body>
        <Form onClick={(e) => e.stopPropagation()}>
          <Row>
            <Col sm={4}>
              <Form.Group className="mb-3">
                <Form.Label>Flight Number</Form.Label>
                <Form.Control
                  type="text"
                  placeholder="Enter flight number (e.g. AA100)"
                  name="flight_number"
                  onChange={handleChange}
                  value={formData.flight_number}
                />
              </Form.Group>
            </Col>
            <Col sm={4}>
              <Form.Group className="mb-3">
                <Form.Label>Airline</Form.Label>
                <Form.Control
                  type="text"
                  placeholder="Enter the airline"
                  name="airline"
                  onChange={handleChange}
                  value={formData.airline}
                />
              </Form.Group>
            </Col>
            <Col sm={4}>
              <Form.Group className="mb-3">
                <Form.Label>Departure</Form.Label>
                <Form.Control
                  type="date"
                  name="departure_date"
                  onChange={handleChange}
                  value={formData.departure_date}
                />
              </Form.Group>
            </Col>
          </Row>
          <Row>
            <Col md={4}>
              <Form.Group className="mb-3">
                <Form.Label>Departure Time</Form.Label>
                <Form.Control
                  type="time"
                  name="departure_time"
                  onChange={handleChange}
                  value={getTime(formData.departure_time)}
                />
              </Form.Group>
            </Col>
            <Col md={4}>
              <Form.Group className="mb-3">
                <Form.Label>Origin</Form.Label>
                <Form.Control
                  type="text"
                  name="origin"
                  onChange={handleChange}
                  value={formData.origin}
                />
              </Form.Group>
            </Col>
            <Col md={4}>
              <Form.Group className="mb-3">
                <Form.Label>Origin Code</Form.Label>
                <Form.Control
                  type="text"
                  name="origin_code"
                  onChange={handleChange}
                  value={formData.origin_code}
                />
              </Form.Group>
            </Col>
          </Row>
          <Row>
            <Col md={4}>
              <Form.Group className="mb-3">
                <Form.Label>Arrival Time</Form.Label>
                <Form.Control
                  type="time"
                  name="arrival_time"
                  onChange={handleChange}
                  value={getTime(formData.arrival_time)}
                />
              </Form.Group>
            </Col>
            <Col md={4}>
              <Form.Group className="mb-3">
                <Form.Label>Destinstation</Form.Label>
                <Form.Control
                  type="text"
                  name="destination"
                  onChange={handleChange}
                  value={formData.destination}
                />
              </Form.Group>
            </Col>
            <Col md={4}>
              <Form.Group className="mb-3">
                <Form.Label>Destination Code</Form.Label>
                <Form.Control
                  type="text"
                  name="destination_code"
                  onChange={handleChange}
                  value={formData.destination_code}
                />
              </Form.Group>
            </Col>
          </Row>
        </Form>
        <div className="text-end">
          <Button
            variant="dark"
            size="sm"
            onClick={() => onRemoveItem(item.id)}
          >
            <TrashBin />
          </Button>
        </div>
      </Card.Body>
    </Card>
  );
}
