import { useState } from "react";
import "../../styles/FlightResults.css";
import { Card, Row, Col, Button, Spinner } from "react-bootstrap";
import { Link, redirect, useLoaderData } from "react-router-dom";
import { fetchFlightData } from "../../utils/searchFlight";
import PaginationComponent from "../../components/PaginationComponent";

export const flightsLoader = async () => {
  const formData = JSON.parse(sessionStorage.getItem("bookingData"));
  if (!formData) {
    return redirect("/trips/booking");
  }
  const results = await fetchFlightData(formData);
  if (results.error) {
    throw new Response(results.error);
  }
  return JSON.parse(results);
};

export default function FlightResults() {
  const flightData = useLoaderData();
  const bookingData = JSON.parse(sessionStorage.getItem("bookingData"));
  const [currentPage, setCurrentPage] = useState(1);
  const resultsPerPage = 4;

  if (!flightData)
    return (
      <div className="text-center mt-5">
        <Spinner animation="border" role="status">
          <span className="visually-hidden">Loading...</span>
        </Spinner>
        <p className="mt-2 fs-4">Finding the best offers for you...</p>
      </div>
    );

  // Extract results array from the API response
  const data = flightData?.results || [];
  const searchUrl = flightData?.searchUrl || "https://www.skyscanner.net/";

  if (data.length === 0) {
    return (
      <div className="text-center mt-5">
        <p className="fs-4">
          No flights found for your criteria. Try changing your search criteria.
        </p>
        <div className="mt-3 d-flex justify-content-center align-items-center">
          <Link to="/trips/booking" className="text-decoration-none">
            <Button variant="success">Go back</Button>
          </Link>
          <Button
            href={searchUrl}
            target="_blank"
            variant="primary"
            className="ms-5"
          >
            See More on Scyscanner
          </Button>
          <Link
            to="/trips/booking/accomondations"
            className="ms-5 text-decoration-none"
          >
            <Button variant="dark" className="mx-auto d-block">
              Find Accomondation
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  const indexOfLastResult = currentPage * resultsPerPage;
  const indexOfFirstResult = indexOfLastResult - resultsPerPage;
  const currentData = data.slice(indexOfFirstResult, indexOfLastResult);

  const totalPages = Math.ceil(data.length / resultsPerPage);

  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
  };

  const flightDetails = (transportation) => {
    return (
      <div>
        <p className="flight">
          {transportation.origin.displayCode} →{" "}
          {transportation.destination.displayCode}
        </p>
        <p className="dateTime">
          {new Date(transportation.departure).toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
            hour12: false,
          })}{" "}
          -{" "}
          {new Date(transportation.arrival).toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
            hour12: false,
          })}
        </p>
        <p className="duration mb-2">
          <span className="fw-bold">Duration:</span>{" "}
          {Math.floor(transportation.durationInMinutes / 60)}h{" "}
          {transportation.durationInMinutes % 60}m
        </p>
      </div>
    );
  };

  return (
    <>
      <h1 className="text-center my-3">Flight Results</h1>
      {currentData.map((flight, i) => {
        const transp1 = flight.transportation[0];
        const transp2 = flight.transportation[1];
        return (
          <Card key={i} className="mb-3">
            <Card.Body className="py-2">
              <Row className="align-items-center text-center">
                <Col md={9} className="flightCol">
                  <Row className="mb-1 ">
                    <Col md={4}>
                      <img
                        src={transp1.carriers[0].logoUrl}
                        alt={transp1.carriers[0].name}
                        style={{ width: "50px" }}
                      />
                      <p>{transp1.carriers[0].name}</p>
                    </Col>
                    <Col md={8}>{flightDetails(transp1)}</Col>
                  </Row>
                  <Row>
                    <Col md={4}>
                      <img
                        src={transp1.carriers[0].logoUrl}
                        alt={transp1.carriers[0].name}
                        style={{ width: "50px" }}
                      />
                      <p>{transp1.carriers[0].name}</p>
                    </Col>
                    <Col md={8}>{flightDetails(transp2)}</Col>
                  </Row>
                </Col>

                <Col md={3} className="text-center my-3">
                  <p className="fw-bold fs-4 mb-1">
                    {(
                      parseInt(flight.price.raw) /
                      (parseInt(bookingData.numAdults) +
                        parseInt(bookingData.numChildren) +
                        parseInt(bookingData.numInfants))
                    ).toFixed(2)}{" "}
                    €
                  </p>
                  <p className="fw-light mb-2">
                    Total: {flight.price.formatted}
                  </p>
                  <Button
                    href={flight.url}
                    target="_blank"
                    variant="secondary"
                    className="text-decoration-none dealBtn"
                  >
                    View Deal
                  </Button>
                </Col>
              </Row>
            </Card.Body>
          </Card>
        );
      })}
      <Row>
        <Col>
          {currentPage === totalPages && (
            <div className="text-center mt-2 mb-3">
              <Button href={searchUrl} target="_blank" variant="secondary">
                See More Deals on Scyscanner
              </Button>
            </div>
          )}
          <PaginationComponent
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={handlePageChange}
          />
        </Col>
      </Row>

      <section className="my-5">
        <h2 className="fs-5 text-center mb-3 lh-base">
          Done with flight searching? Take a look at accomondations!
        </h2>
        <Link
          to="/trips/booking/accomondations"
          className=" text-decoration-none"
        >
          <Button variant="dark" className="mx-auto d-block">
            Find Accomondation
          </Button>
        </Link>
      </section>
    </>
  );
}
