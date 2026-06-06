import {
  Button,
  Card,
  Col,
  Dropdown,
  DropdownButton,
  Image,
  ListGroup,
  Row,
} from "react-bootstrap";
import { removeActivityFromTrip } from "../../../controller/trip_activities_selection";
import { displayPriceLevel } from "../../../utils/priceLevel.jsx";
import TrashBin from "../../../assets/bi-trash.svg?react";
import Pin from "../../../assets/pin.svg?react";
import Star from "../../../assets/star.svg?react";
import Map from "../../../assets/map.svg?react";
import Check from "../../../assets/check.svg?react";

export default function ActivityCard({
  activity,
  tripDays,
  itineraryActivities,
  handleDaySelection,
  onRemoveActivity,
  tripId,
}) {
  const selectedDays = itineraryActivities
    .filter((item) => item.activity.activity_id === activity.id)
    .map((item) => item.day_number);

  const toggleDaySelection = (dayNumber) => {
    const isSelected = itineraryActivities.some(
      (item) =>
        item.activity.activity_id === activity.id &&
        item.day_number === dayNumber
    );

    if (isSelected) {
      handleDaySelection(activity, dayNumber, "remove");
    } else {
      handleDaySelection(activity, dayNumber, "add");
    }
  };

  const handleRemoveActivity = async (activity) => {
    const result = await removeActivityFromTrip(tripId, activity.id);
    if (result.statusCode !== 204) {
      console.error(result.error);
      return;
    }
    onRemoveActivity(activity);
  };

  return (
    <>
      <Row className="my-3 gy-2">
        <Col md={4} lg={3} className="d-flex align-items-center">
          <Image
            src={activity.img}
            rounded
            className="object-fit-cover w-100"
            style={{ height: "20em" }}
            alt={activity.name}
          />
        </Col>
        <Col lg={9} md={8} className="ps-1 d-flex">
          <Card
            key={activity.id}
            style={{ border: "none" }}
            bg="secondary-subtle border"
            border="subtle"
          >
            <Card.Body>
              <Card.Title>{activity.name}</Card.Title>
              <Card.Text
                className="text-muted my-2"
                style={{
                  display: "-webkit-box",
                  WebkitLineClamp: 4, // Number of lines to show before ellipsis
                  WebkitBoxOrient: "vertical",
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                }}
              >
                {activity.description}
              </Card.Text>
              <ListGroup variant="flush mt-4">
                <ListGroup.Item className="bg-secondary-subtle border-top border-bottom border-secondary px-1">
                  <Row className="d-flex align-items-center justify-content-between gy-2">
                    <Col lg={8} sm={12} className="d-flex align-items-center">
                      <Pin />
                      <p className="ps-1">{activity.address}</p>
                    </Col>
                    <Col
                      lg={1}
                      sm={6}
                      className="d-flex align-items-center justify-content-end justify-content-sm-start"
                      style={{ color: "darkgreen" }}
                    >
                      {displayPriceLevel(activity.price_level)}
                    </Col>
                    <Col
                      lg={3}
                      sm={6}
                      className="d-flex align-items-center justify-content-end"
                    >
                      <Star />{" "}
                      <p className="ps-1 text-muted">
                        <span style={{ color: "goldenrod" }}>
                          {activity.rating}
                        </span>{" "}
                        ({activity.user_rating_count})
                      </p>
                    </Col>
                  </Row>
                </ListGroup.Item>
              </ListGroup>

              <Row className="mt-4">
                <Col xs={6}>
                  <a
                    href={activity.google_maps_uri}
                    target="_blank"
                    className="text-reset d-flex my-1"
                  >
                    <Button
                      variant="dark"
                      size="sm"
                      className="d-flex align-self-start"
                      aria-label="Google Maps"
                    >
                      <Map />
                    </Button>
                  </a>
                </Col>
                <Col xs={6} className="d-flex justify-content-end">
                  <Row className="gy-2">
                    <Col className="text-end text-sm-start">
                      <DropdownButton
                        title="Add to itinerary"
                        aria-label="Add to itinerary"
                        variant="dark"
                        size="sm"
                      >
                        {tripDays.map((day, index) => (
                          <Dropdown.Item
                            key={index}
                            onClick={() => toggleDaySelection(index + 1)}
                          >
                            {day}
                            {selectedDays.includes(index + 1) && <Check />}
                          </Dropdown.Item>
                        ))}
                      </DropdownButton>
                    </Col>
                    <Col className="text-end text-sm-start">
                      <Button
                        variant="dark"
                        size="sm"
                        onClick={() => handleRemoveActivity(activity)}
                        aria-label="Remove Activity"
                      >
                        <TrashBin />
                      </Button>
                    </Col>
                  </Row>
                </Col>
              </Row>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </>
  );
}
