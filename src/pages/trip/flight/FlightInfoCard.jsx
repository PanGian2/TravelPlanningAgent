import { Card } from "react-bootstrap";
import { formatDate, getTime } from "../../../utils/formatDate";
import RightArrow from "../../../assets/right-arrow.svg?react";

export default function FlightInfoCard({ item, toggleEditMode }) {
  return (
    <Card
      className="mb-4 bg-secondary-subtle"
      style={{ border: "none" }}
      onClick={() => toggleEditMode(item.id)}
    >
      <Card.Body>
        <Card.Title className="d-flex align-items-center mb-3">
          <div className="d-flex flex-column align-items-center pe-4">
            <span className="fs-4">{item.origin_code}</span>
            <span className="fs-6 fw-lighter">{item.origin}</span>
          </div>{" "}
          <RightArrow />{" "}
          <div className="d-flex flex-column align-items-center ps-4">
            <span className="fs-4">{item.destination_code}</span>
            <span className="fs-6 fw-lighter">{item.destination}</span>
          </div>{" "}
        </Card.Title>
        <Card.Text>
          <span className="fs-5">
            Departure: {formatDate(item.departure_date)} |
          </span>{" "}
          <span className="fs-5">
            {getTime(item.departure_time)} - {getTime(item.arrival_time)}
          </span>
          <br />
          <span className="text-muted fw-light">
            {item.airline} {item.flight_number}
          </span>
        </Card.Text>
      </Card.Body>
    </Card>
  );
}
