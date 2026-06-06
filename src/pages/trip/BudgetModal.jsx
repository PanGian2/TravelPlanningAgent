import { Button, Modal, Row } from "react-bootstrap";
import { budgetOptions } from "../../utils/travellerOptions";
import InputCard from "../booking/InputCard";

export default function BudgetModal({
  show,
  handleClose,
  formData,
  handleInputChange,
  handleSubmit,
}) {
  return (
    <Modal show={show} onHide={handleClose} centered>
      <Modal.Header closeButton className="text-bg-primary">
        <Modal.Title>What is your budget?</Modal.Title>
      </Modal.Header>
      <Modal.Body className="">
        <Row className="g-4">
          {budgetOptions.map((item, index) => (
            <InputCard
              key={index}
              item={item}
              formData={formData}
              handleInputChange={handleInputChange}
              formKey={"budget"}
            />
          ))}
        </Row>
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
