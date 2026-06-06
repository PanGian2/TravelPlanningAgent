import { Button, Card, Col, Form, Row } from "react-bootstrap";
import { useEffect, useRef, useState } from "react";

export default function AccomondationEditCard({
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

    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));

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
            <Col>
              <Form.Group className="mb-3">
                <Form.Label>Full Address</Form.Label>
                <Form.Control
                  type="text"
                  placeholder="Enter the full address"
                  name="address"
                  onChange={handleChange}
                  value={formData.address}
                />
              </Form.Group>
            </Col>
          </Row>
          <Row>
            <Col sm={6}>
              <Form.Group className="mb-3">
                <Form.Label>Check-In</Form.Label>
                <Form.Control
                  type="date"
                  placeholder="Enter check-in date"
                  name="departure_date"
                  onChange={handleChange}
                  value={formData.departure_date}
                />
              </Form.Group>
            </Col>
            <Col sm={6}>
              <Form.Group className="mb-3">
                <Form.Label>Check-Out</Form.Label>
                <Form.Control
                  type="date"
                  placeholder="Enter check-out date"
                  name="return_date"
                  onChange={handleChange}
                  value={formData.return_date}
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
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              fill="currentColor"
              className="bi bi-trash"
              viewBox="0 0 16 16"
            >
              <path d="M5.5 5.5A.5.5 0 0 1 6 6v6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5m2.5 0a.5.5 0 0 1 .5.5v6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5m3 .5a.5.5 0 0 0-1 0v6a.5.5 0 0 0 1 0z" />
              <path d="M14.5 3a1 1 0 0 1-1 1H13v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V4h-.5a1 1 0 0 1-1-1V2a1 1 0 0 1 1-1H6a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1h3.5a1 1 0 0 1 1 1zM4.118 4 4 4.059V13a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1V4.059L11.882 4zM2.5 3h11V2h-11z" />
            </svg>
          </Button>
        </div>
      </Card.Body>
    </Card>
  );
}
