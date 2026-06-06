import { useEffect, useState } from "react";
import { Button, Card, Col, Image, ListGroup, Row } from "react-bootstrap";
import { displayPriceLevel } from "../../../utils/priceLevel";
import Pin from "../../../assets/pin.svg?react";
import Map from "../../../assets/map.svg?react";

export default function SuggestionCard({ suggestions, onAddItinerary }) {
  const [index, setIndex] = useState(0);
  const [currentSuggestion, setCurrentSuggestion] = useState(null);

  useEffect(() => {
    if (suggestions && suggestions.length > 0) {
      setCurrentSuggestion(suggestions[index]);
    } else {
      setCurrentSuggestion(null);
    }
  }, [suggestions, index]);

  const handleNextSuggestion = () => {
    setIndex((prevIndex) => {
      const nextIndex = (prevIndex + 1) % suggestions.length; // Cycle through
      return nextIndex;
    });
  };

  return (
    <>
      <Row className="my-3 gy-2">
        <Col md={4} lg={3} className="d-flex align-items-center">
          <Image
            src={currentSuggestion?.img}
            rounded
            className="object-fit-cover w-100"
            style={{ height: "20em" }}
            alt={currentSuggestion?.name}
          />
        </Col>
        <Col lg={9} md={8} className="ps-1 d-flex">
          <Card
            style={{ background: "none", border: "none" }}
            bg="secondary-subtle border"
            border="subtle"
          >
            <Card.Body>
              <Card.Title>{currentSuggestion?.name}</Card.Title>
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
                {currentSuggestion?.description}
              </Card.Text>

              <ListGroup variant="flush" className="mt-3">
                <ListGroup.Item className="bg-secondary-subtle border-top border-bottom border-secondary px-1">
                  <Row className="align-items-center justify-content-between gy-2">
                    <Col lg={8} sm={12} className="d-flex align-items-center">
                      <Pin />
                      <p className="ps-1">{currentSuggestion?.address}</p>
                    </Col>
                    <Col
                      lg={1}
                      sm={6}
                      className="d-flex align-items-center justify-content-end justify-content-sm-start"
                      style={{ color: "darkgreen" }}
                    >
                      {displayPriceLevel(currentSuggestion?.price_level)}
                    </Col>
                    <Col
                      lg={3}
                      sm={6}
                      className="d-flex align-items-center justify-content-end"
                    >
                      {currentSuggestion?.rating && (
                        <>
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="16"
                            height="16"
                            fill="currentColor"
                            className="bi bi-star-fill"
                            viewBox="0 0 16 16"
                            style={{ color: "goldenrod" }}
                          >
                            <path d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z" />
                          </svg>{" "}
                          <p className="ps-1 text-muted">
                            <span style={{ color: "goldenrod" }}>
                              {currentSuggestion?.rating}
                            </span>{" "}
                            ({currentSuggestion?.user_rating_count})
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
                      href={currentSuggestion?.google_maps_uri}
                      target="_blank"
                      className="text-reset d-flex my-1"
                    >
                      <Map />
                    </a>
                  </Button>
                </Col>
                <Col xs={8} className="d-flex justify-content-end">
                  <div className="mx-4">
                    <Button onClick={handleNextSuggestion}>Change</Button>
                  </div>
                  <div>
                    <Button
                      variant="dark"
                      className="btn"
                      onClick={() => onAddItinerary(currentSuggestion)}
                      aria-label="Keep Suggestion"
                    >
                      Keep
                    </Button>
                  </div>
                </Col>
              </Row>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </>
  );
}
