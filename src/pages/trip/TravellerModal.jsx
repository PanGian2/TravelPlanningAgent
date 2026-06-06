import { Button, Form, Modal } from "react-bootstrap";

export default function TravellerModal({
  show,
  handleClose,
  handleInputChange,
  handleSubmit,
}) {
  return (
    <Modal show={show} onHide={handleClose} centered>
      <Modal.Header closeButton className="text-bg-primary">
        <Modal.Title>With whom are you travelling?</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <Form.Group className="">
          <Form.Label>Adults</Form.Label>
          <Form.Control
            type="number"
            name="num_adults"
            onChange={(e) => handleInputChange(e.target.name, e.target.value)}
            defaultValue={1}
          />
        </Form.Group>
        <Form.Group className="mt-3">
          <Form.Label>Children (2-12 years) </Form.Label>
          <Form.Control
            type="number"
            name="num_children"
            onChange={(e) => handleInputChange(e.target.name, e.target.value)}
            defaultValue={0}
          />
        </Form.Group>
        <Form.Group className="mt-3">
          <Form.Label>Infants (0-2 years)</Form.Label>
          <Form.Control
            type="number"
            name="num_infants"
            onChange={(e) => handleInputChange(e.target.name, e.target.value)}
            defaultValue={0}
          />
        </Form.Group>
      </Modal.Body>
      <Modal.Footer className="bg-secondary-subtle">
        <Button variant="secondary" onClick={handleClose}>
          Close
        </Button>
        <Button variant="primary" onClick={handleSubmit}>
          Submit
        </Button>
      </Modal.Footer>
    </Modal>
  );
}
