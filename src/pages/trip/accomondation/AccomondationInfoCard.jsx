import { Card } from "react-bootstrap";
import { formatDate } from "../../../utils/formatDate";

export default function AccomondationInfoCard({ item, toggleEditMode }) {
  if (!item) return null;
  return (
    <Card
      className="mb-4 bg-secondary-subtle"
      style={{ border: "none" }}
      onClick={() => toggleEditMode(item.id)}
    >
      <Card.Body>
        <Card.Title className="d-flex align-items-center">
          <span className="fs-4 fw-bold">
            {item && item.address.split(",").slice(0, 2).join(",")}
          </span>
        </Card.Title>
        <Card.Subtitle className="mb-3">
          <span>{item.address}</span>
        </Card.Subtitle>
        <Card.Text>
          <span className="fs-5">
            {formatDate(item.departure_date)} - {formatDate(item.return_date)}
          </span>
        </Card.Text>
      </Card.Body>
    </Card>
  );
}
