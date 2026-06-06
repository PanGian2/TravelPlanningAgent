import { useState } from "react";
import { Button, Card, Col, Image, ListGroup, Row } from "react-bootstrap";
import { DateRangePicker } from "rsuite";
import {
  removeItinerary,
  updateItineraryTimeRange,
} from "../../../controller/itinerary";
import SuggestionCard from "./SuggestionCard";
import { suggestCafe, suggestRestaurant } from "../../../utils/placesUtils";
import { displayPriceLevel } from "../../../utils/priceLevel.jsx";
import Pin from "../../../assets/pin.svg?react";
import Star from "../../../assets/star.svg?react";
import Map from "../../../assets/map.svg?react";
import Clock from "../../../assets/clock.svg?react";
import TrashBin from "../../../assets/bi-trash.svg?react";

export default function ItineraryCard({
  item,
  trip,
  onRemoveItinerary,
  onUpdateItinerary,
  onAddItinerary,
  isDragging,
}) {
  const itinerary = item;
  const [suggestions, setSuggestions] = useState();
  const [showPicker, setShowPicker] = useState(
    itinerary.start_time && itinerary.end_time
  );
  const [timeRange, setTimeRange] = useState([
    itinerary.start_time
      ? new Date(`1970-01-01T${itinerary.start_time}`)
      : null,
    itinerary.end_time ? new Date(`1970-01-01T${itinerary.end_time}`) : null,
  ]);

  const handleAddTime = () => {
    setShowPicker(true);
  };

  const handleTimeChange = async (range) => {
    if (range) {
      setTimeRange(range);
      const startTime = range[0].toTimeString().slice(0, 9);
      const endTime = range[1].toTimeString().slice(0, 9);
      await updateItineraryTimeRange(
        startTime,
        endTime,
        itinerary.itinerary_id
      );
      onUpdateItinerary(itinerary, startTime, endTime);
    }
  };

  const handleClearTime = async () => {
    setTimeRange([null, null]);
    setShowPicker(false);
    await updateItineraryTimeRange(null, null, itinerary.itinerary_id);
    onUpdateItinerary(itinerary, null, null);
  };

  const handleRemoveItinerary = async (itinerary) => {
    console.log(itinerary);

    const result = await removeItinerary(itinerary.itinerary_id);
    if (result.statusCode !== 204) {
      console.error(result.error);
      return;
    }
    onRemoveItinerary(itinerary);
  };

  const handleAddItinerary = async (activity) => {
    setSuggestions();
    await onAddItinerary(
      activity,
      itinerary.day_number,
      itinerary.position + 1
    );
  };

  const onSuggestCafe = async () => {
    const suggestedCafes = await suggestCafe(
      itinerary.activity.lat,
      itinerary.activity.lng,
      trip.destination,
      trip.budget
    );
    setSuggestions(suggestedCafes);
  };

  const onSuggestRestaurant = async () => {
    const suggestedRestaurants = await suggestRestaurant(
      itinerary.activity.lat,
      itinerary.activity.lng,
      trip.destination,
      trip.budget
    );
    setSuggestions(suggestedRestaurants);
  };

  return (
    <>
      <Row className="my-3 gy-2" key={itinerary.itinerary_id}>
        <Col md={4} lg={3} className="d-flex align-items-center">
          <Image
            src={itinerary.activity.img}
            rounded
            className="object-fit-cover w-100"
            style={{ height: "20em" }}
            alt={itinerary.activity.name}
          />
        </Col>
        <Col lg={9} md={8} className="ps-1 d-flex">
          <Card
            style={{ background: "none", border: "none" }}
            bg="secondary-subtle border"
            border="subtle"
          >
            <Card.Body>
              <Card.Title>{itinerary.activity.name}</Card.Title>
              <Card.Text
                className="text-muted my-2"
                style={{
                  display: "-webkit-box",
                  WebkitLineClamp: 3, // Number of lines to show before ellipsis
                  WebkitBoxOrient: "vertical",
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                }}
              >
                {itinerary.description
                  ? itinerary.description
                  : itinerary.activity.description}
              </Card.Text>

              {showPicker && (
                <div className="">
                  <DateRangePicker
                    format="HH:mm"
                    value={timeRange}
                    onChange={handleTimeChange}
                    placeholder="Select time range"
                    onClean={handleClearTime}
                    className="picker"
                  />
                </div>
              )}
              {itinerary.notes && (
                <Card.Text className="mt-2">
                  <b>Odysseus note: </b>
                  {itinerary.notes}
                </Card.Text>
              )}

              <ListGroup variant="flush" className="mt-3">
                <ListGroup.Item className="bg-secondary-subtle border-top border-bottom border-secondary px-1">
                  <Row className="align-items-center justify-content-between gy-2">
                    <Col lg={8} sm={12} className="d-flex align-items-center">
                      <Pin />
                      <p className="ps-1">{itinerary.activity.address}</p>
                    </Col>
                    <Col
                      lg={1}
                      sm={6}
                      className="d-flex align-items-center justify-content-end justify-content-sm-start"
                      style={{ color: "darkgreen" }}
                    >
                      {displayPriceLevel(itinerary.activity.price_level)}
                    </Col>
                    <Col
                      lg={3}
                      sm={6}
                      className="d-flex align-items-center justify-content-end"
                    >
                      {itinerary.activity.rating && (
                        <>
                          <Star />{" "}
                          <p className="ps-1 text-muted">
                            <span style={{ color: "goldenrod" }}>
                              {itinerary.activity.rating}
                            </span>{" "}
                            ({itinerary.activity.user_rating_count})
                          </p>
                        </>
                      )}
                    </Col>
                  </Row>
                </ListGroup.Item>
              </ListGroup>

              <Row className="mt-3">
                <Col xs={4}>
                  <Button
                    variant="dark"
                    size="sm"
                    className="d-flex align-self-start"
                    aria-label="Google Maps"
                  >
                    <a
                      href={itinerary.activity.google_maps_uri}
                      target="_blank"
                      className="text-reset d-flex my-1"
                    >
                      <Map />
                    </a>
                  </Button>
                </Col>
                <Col xs={8} className="d-flex justify-content-end">
                  <div className="mx-4">
                    {!showPicker && (
                      <Button
                        variant="outline-dark"
                        size=""
                        className="d-flex align-items-center"
                        onClick={handleAddTime}
                        aria-label="Add Time"
                      >
                        <Clock />
                        Add Time
                      </Button>
                    )}
                  </div>
                  <div>
                    <Button
                      variant="dark"
                      className="btn"
                      onClick={() => handleRemoveItinerary(itinerary)}
                      aria-label="Remove Itinerary"
                    >
                      <TrashBin />
                    </Button>
                  </div>
                </Col>
              </Row>
            </Card.Body>
          </Card>
        </Col>
      </Row>
      {itinerary.activity.type === "Attraction" && !suggestions && (
        <div className="d-flex justify-content-start">
          <Button
            variant="dark"
            size="sm"
            className="me-2"
            style={{ display: isDragging ? "none" : "block" }}
            onClick={onSuggestCafe}
          >
            Suggest Cafe
          </Button>
          <Button
            variant="dark"
            size="sm"
            className="me-2"
            style={{ display: isDragging ? "none" : "block" }}
            onClick={onSuggestRestaurant}
          >
            Suggest Restaurant
          </Button>
        </div>
      )}
      {suggestions && (
        <SuggestionCard
          suggestions={suggestions}
          onAddItinerary={handleAddItinerary}
          isDragging={isDragging}
        />
      )}
    </>
  );
}
