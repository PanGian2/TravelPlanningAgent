import { useState } from "react";
import { Button, Col, Dropdown, Row } from "react-bootstrap";
import BudgetModal from "./BudgetModal";
import { updateTrip } from "../../controller/trip";
import { Form, useParams } from "react-router-dom";
import TravellerModal from "./TravellerModal";
import ThreeDots from "../../assets/three-dots.svg?react";
import Airplane from "../../assets/airplane.svg?react";
import House from "../../assets/house.svg?react";
import PiggyBank from "../../assets/piggy-bank.svg?react";
import Person from "../../assets/person.svg?react";

export default function TripDetails({ setBudget, setTravellers }) {
  const { tripId } = useParams();
  const [showBudgetModal, setShowBudgetModal] = useState(false);
  const [showTravellersModal, setShowTravellersModal] = useState(false);
  const [formData, setFormData] = useState({});

  const handleShowBudgetModal = () => setShowBudgetModal(true);
  const handleCloseBudgetModal = () => setShowBudgetModal(false);

  const handleShowTravellersModal = () => setShowTravellersModal(true);
  const handleCloseTravellersModal = () => setShowTravellersModal(false);

  const handleInputChange = (formKey, value) => {
    setFormData({ ...formData, [formKey]: value });
  };

  const handleSubmit = async () => {
    if (formData.budget) {
      const response = await updateTrip(formData, tripId);
      if (response.statusCode !== 204) {
        console.error(response.error);
        return;
      }
      setBudget(formData.budget);
    }
    if (formData.num_adults || formData.num_children || formData.num_infants) {
      const response = await updateTrip(formData, tripId);
      if (response.statusCode !== 204) {
        console.error(response.error);
        return;
      }
      setTravellers(formData);
    }
    setFormData({});
    handleCloseBudgetModal();
    handleCloseTravellersModal();
  };
  return (
    <>
      <div className="border rounded-2 bg-secondary-subtle pt-1 pb-3">
        <Row className="my-1">
          <Col>
            <h2 className="text-start ms-3 fs-3">Trip Info</h2>
          </Col>
          <Col>
            <div className="text-end me-2">
              <Dropdown>
                <Dropdown.Toggle
                  variant="secondary"
                  size="sm"
                  className="rounded-5 d-inline-block px-1 py-0 opacity-25"
                  aria-label="Options"
                >
                  <ThreeDots />
                </Dropdown.Toggle>
                <Dropdown.Menu>
                  <Form method="post" action="destroy">
                    <Dropdown.Item
                      className="text-decoration-none"
                      as={"button"}
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="16"
                        height="16"
                        fill="currentColor"
                        className="bi bi-trash me-2 mb-1"
                        viewBox="0 0 16 16"
                      >
                        <path d="M5.5 5.5A.5.5 0 0 1 6 6v6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5m2.5 0a.5.5 0 0 1 .5.5v6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5m3 .5a.5.5 0 0 0-1 0v6a.5.5 0 0 0 1 0z" />
                        <path d="M14.5 3a1 1 0 0 1-1 1H13v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V4h-.5a1 1 0 0 1-1-1V2a1 1 0 0 1 1-1H6a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1h3.5a1 1 0 0 1 1 1zM4.118 4 4 4.059V13a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1V4.059L11.882 4zM2.5 3h11V2h-11z" />
                      </svg>
                      Delete
                    </Dropdown.Item>
                  </Form>
                </Dropdown.Menu>
              </Dropdown>
            </div>
          </Col>
        </Row>

        <Row className="">
          <Col className="text-center">
            <Button
              variant="link"
              href="#flightReservation"
              className="text-reset text-decoration-none"
            >
              <Airplane />
              <p>Flights</p>
            </Button>
          </Col>
          <Col className="text-center">
            <Button
              variant="link"
              href="#accReservation"
              className="text-reset text-decoration-none"
            >
              <House />
              <p>Accommodations</p>
            </Button>
          </Col>
          <Col className="text-center">
            <Button
              variant="none"
              className="text-reset"
              onClick={handleShowBudgetModal}
            >
              <PiggyBank />
              <p>Budget</p>
            </Button>
          </Col>
          <Col className="text-center">
            <Button
              variant="none"
              className="text-reset"
              onClick={handleShowTravellersModal}
            >
              <Person />
              <p>Travellers</p>
            </Button>
          </Col>
        </Row>
      </div>
      <BudgetModal
        show={showBudgetModal}
        handleClose={handleCloseBudgetModal}
        handleInputChange={handleInputChange}
        handleSubmit={handleSubmit}
        formData={formData}
      />
      <TravellerModal
        show={showTravellersModal}
        handleClose={handleCloseTravellersModal}
        handleInputChange={handleInputChange}
        handleSubmit={handleSubmit}
        formData={formData}
      />
    </>
  );
}
