import { Button, Col, Row, Spinner } from "react-bootstrap";
import { getAirbnbListings } from "../../utils/searchAccomondation.js";
import "../../styles/AccomondationResults.css";
import { Link, redirect, useLoaderData } from "react-router-dom";
import CustomCarousel from "../../components/CustomCarousel.jsx";
import { useState } from "react";
import PaginationComponent from "../../components/PaginationComponent.jsx";

export const accomondationLoader = async () => {
  const bookingData = JSON.parse(sessionStorage.getItem("bookingData"));
  if (!bookingData) {
    return redirect("/trips/booking");
  }
  try {
    const results = await getAirbnbListings(bookingData);
    return JSON.parse(results);
  } catch (error) {
    throw new Response(error.message, { status: 500 });
  }
};

export default function AccomondationResults() {
  const accData = useLoaderData();
  const [currentPage, setCurrentPage] = useState(1);
  const resultsPerPage = 8;

  if (!accData)
    return (
      <div className="text-center mt-5">
        <Spinner animation="border" role="status">
          <span className="visually-hidden">Loading...</span>
        </Spinner>
        <p className="mt-2 fs-4">Finding the best offers for you...</p>
      </div>
    );

  // Extract results array from the API response
  const data = accData?.results || [];
  const searchUrl = accData?.searchUrl || "https://www.airbnb.com/";

  const indexOfLastResult = currentPage * resultsPerPage;
  const indexOfFirstResult = indexOfLastResult - resultsPerPage;
  const currentData = data.slice(indexOfFirstResult, indexOfLastResult);

  const totalPages = Math.ceil(data.length / resultsPerPage);

  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
  };

  return (
    <>
      <h1 className="text-center my-3">Accomondation Results</h1>
      <Row className="my-3" as={"section"}>
        {currentData.map((accomondation, i) => {
          return (
            <Col key={i} sm={6} md={4} lg={3} className="my-3 info">
              <CustomCarousel imgs={accomondation.images} />
              <Link
                to={accomondation.url}
                target="_blank"
                className="text-decoration-none text-dark"
              >
                <div className="my-3">
                  <h2 className="fs-5 mb-1 lh-base">{accomondation.name}</h2>
                  <p className="text-muted mb-2">📍 {accomondation.address}</p>
                  <p className="mb-1 fs-6">
                    <strong>{accomondation.price}€</strong> in total
                  </p>
                  <p>
                    {accomondation.rating}⭐ ({accomondation.reviewsCount})
                  </p>
                </div>
              </Link>
            </Col>
          );
        })}
      </Row>
      <Row>
        <Col>
          {currentPage === totalPages && (
            <div className="text-center mt-2 mb-3">
              <Button
                href={searchUrl}
                target="_blank"
                variant="secondary"
                className="text-decoration-none dealBtn"
              >
                See More Deals on Airbnb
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
      <Row as={"section"} className="my-3">
        <h2 className="fs-4 text-center">
          Done with accomondation searching? Let's plan your trip!
        </h2>
        <Link to={"/trips/new"} className="text-decoration-none">
          <Button variant="dark" className="mx-auto d-block mt-2">
            Plan Trip 🚀
          </Button>
        </Link>
      </Row>
    </>
  );
}
