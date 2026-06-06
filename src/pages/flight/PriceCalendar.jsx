import Calendar from "react-calendar";
import { Button, Col, Row, Spinner } from "react-bootstrap";
import {
  Form,
  Link,
  redirect,
  useLoaderData,
  useNavigation,
} from "react-router-dom";
import { useState } from "react";
import { fetchPriceCalendar, getFlightCode } from "../../utils/searchFlight";
import "react-calendar/dist/Calendar.css";
import "../../styles/PriceCalendar.css";
import { toDefaultFormat } from "../../utils/formatDate";

export const priceCalendarLoader = async () => {
  const bookingData = sessionStorage.getItem("bookingData");
  if (!bookingData) {
    return redirect("/trips/booking");
  }
  const data = JSON.parse(bookingData);
  const nextMonth = new Date(
    new Date(data.departMonth).setMonth(
      new Date(data.departMonth).getMonth() + 1
    )
  );
  const formattedNextMonth = `${nextMonth.getFullYear()}-${(
    nextMonth.getMonth() + 1
  )
    .toString()
    .padStart(2, "0")}`;

  try {
    const promises = [
      getFlightCode(data.origin),
      getFlightCode(data.destination),
    ];
    const [originCode, destinationCode] = await Promise.all(promises);
    data.originCode = originCode;
    data.destinationCode = destinationCode;
    sessionStorage.setItem("bookingData", JSON.stringify(data));
    const calendarPromises = [
      fetchPriceCalendar(data),
      fetchPriceCalendar({
        ...data,
        departMonth: formattedNextMonth,
      }),
    ];
    const [result1, result2] = await Promise.all(calendarPromises);
    const mainMonthPrices = JSON.parse(result1);
    const nextMonthPrices = JSON.parse(result2);
    return { mainMonthPrices, nextMonthPrices };
  } catch (error) {
    throw new Response(error.message, { status: 500 });
  }
};

export const priceCalendarAction = async ({ request }) => {
  const formData = await request.formData();
  const { departDate, returnDate } = Object.fromEntries(formData);

  const bookingData = sessionStorage.getItem("bookingData");
  const data = JSON.parse(bookingData);
  data.departDate = toDefaultFormat(departDate);
  data.returnDate = toDefaultFormat(returnDate);
  sessionStorage.setItem("bookingData", JSON.stringify(data));
  return redirect("/trips/booking/flights");
};

export default function PriceCalendar() {
  const { mainMonthPrices, nextMonthPrices } = useLoaderData();
  const bookingData = sessionStorage.getItem("bookingData");
  const [departDate, setDepartDate] = useState("");
  const [returnDate, setReturnDate] = useState("");
  const navigation = useNavigation();
  const isSubmitting = navigation.state === "loading";

  if (!mainMonthPrices && !nextMonthPrices)
    return (
      <div className="text-center mt-5">
        <Spinner animation="border" role="status">
          <span className="visually-hidden">Loading...</span>
        </Spinner>
        <p className="mt-2 fs-4">Finding the best offers for you...</p>
      </div>
    );

  if (mainMonthPrices.data && mainMonthPrices.data.length === 0) {
    const searchUrl = "https://www.skyscanner.net/";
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
        </div>
      </div>
    );
  }

  // Handle date selection
  const handleDepartClick = (date) => {
    setDepartDate(date);

    if (returnDate && date > returnDate) {
      setReturnDate(null);
    }
  };

  const handleReturnClick = (date) => {
    const selectedDate = date;
    setReturnDate(selectedDate);
  };

  const disableReturnDates = (date) => {
    const formattedDate = date.getDate() - 1;
    const calendarMonth = date.getMonth() + 1;
    const mainMonth = parseInt(mainMonthPrices.Outbound.split("-")[1]);
    const nextMonth = parseInt(nextMonthPrices.Outbound.split("-")[1]);
    if (
      calendarMonth == mainMonth &&
      !mainMonthPrices.Grid[0][formattedDate]?.Price
    )
      return true;
    if (
      calendarMonth == nextMonth &&
      !nextMonthPrices.Grid[0][formattedDate]?.Price
    )
      return true;
    if (!departDate) return false;
    if (date < departDate) return true;

    return false;
  };

  const disableDepartDates = (date) => {
    const formattedDate = date.getDate() - 1;
    const calendarMonth = date.getMonth() + 1;
    const mainMonth = parseInt(mainMonthPrices.Outbound.split("-")[1]);
    const nextMonth = parseInt(nextMonthPrices.Outbound.split("-")[1]);
    if (
      calendarMonth == mainMonth &&
      !mainMonthPrices.Grid[0][formattedDate]?.Price
    )
      return true;
    if (
      calendarMonth == nextMonth &&
      !nextMonthPrices.Grid[0][formattedDate]?.Price
    )
      return true;
    if (!returnDate) return false;
    if (date > returnDate) return true;
    return false;
  };

  const calcTotal = (dDate, rDate) => {
    const formattedDDate = dDate.getDate() - 1;
    const formattedRDate = rDate.getDate() - 1;
    const departMonth = parseInt(mainMonthPrices.Outbound.split("-")[1]);
    const returnMonth = parseInt(nextMonthPrices.Outbound.split("-")[1]);
    const dPrice =
      dDate.getMonth() + 1 === departMonth
        ? mainMonthPrices.Grid[0][formattedDDate]?.Price
        : nextMonthPrices.Grid[0][formattedDDate]?.Price;
    const rPrice =
      rDate.getMonth() + 1 === returnMonth
        ? nextMonthPrices.Grid[0][formattedRDate]?.Price
        : mainMonthPrices.Grid[0][formattedRDate]?.Price;
    const total = dPrice + rPrice;
    return total;
  };

  // Render custom cell with prices
  const renderTileContent = ({ date }) => {
    const formattedDate = date.getDate() - 1;
    const calendarMonth = date.getMonth() + 1; // Months are 0-indexed

    let price = 0;
    // Format date as 'YYYY-MM-DD'
    if (mainMonthPrices) {
      const mainOutboundMonth = parseInt(
        mainMonthPrices.Outbound.split("-")[1]
      );
      const nextOutboundMonth = parseInt(
        nextMonthPrices.Outbound.split("-")[1]
      );
      if (mainOutboundMonth === calendarMonth)
        price = mainMonthPrices.Grid[0][formattedDate]?.Price;
      else if (nextOutboundMonth === calendarMonth)
        price = nextMonthPrices.Grid[0][formattedDate]?.Price;
    }

    return <span>{price ? <div>{price}€</div> : <div>N/A</div>}</span>;
  };

  return (
    <div className="price-calendar">
      <h1 className="text-center my-3">Flights Price Calendar</h1>
      <Row className="mt-5 gy-3" as={"section"}>
        <Col className="calendar-container">
          <h2>Depart</h2>
          <Calendar
            onClickDay={handleDepartClick}
            defaultValue={new Date()}
            tileContent={renderTileContent}
            tileDisabled={({ date }) => disableDepartDates(date)}
            minDate={
              mainMonthPrices &&
              new Date(mainMonthPrices.Outbound.split("-")[1]) ==
                new Date().getMonth() + 1
                ? new Date()
                : new Date(mainMonthPrices.Outbound)
            }
            maxDate={
              new Date(
                new Date(mainMonthPrices.Outbound).getFullYear(),
                new Date(mainMonthPrices.Outbound).getMonth() + 2,
                0
              )
            }
            className="w-100"
          />
        </Col>
        <Col className="calendar-container">
          <h2>Return</h2>
          <Calendar
            tileContent={renderTileContent}
            defaultValue={new Date()}
            onClickDay={handleReturnClick}
            tileDisabled={({ date }) => disableReturnDates(date)}
            minDate={
              departDate ||
              (mainMonthPrices &&
              new Date(mainMonthPrices.Outbound.split("-")[1]) ==
                new Date().getMonth() + 1
                ? new Date()
                : new Date(mainMonthPrices.Outbound))
            }
            maxDate={
              new Date(
                new Date(mainMonthPrices.Outbound).getFullYear(),
                new Date(mainMonthPrices.Outbound).getMonth() + 2,
                0
              )
            }
            className="w-100"
          />
        </Col>
      </Row>

      <Row as={"section"} className="mt-4 mb-3 align-items-center">
        <Col sm={7}>
          <h2 className="fs-4 lh-base">{bookingData.destination}</h2>
          <h3 className="fs-5">
            {departDate &&
              departDate.toLocaleDateString("en-UK", {
                weekday: "short",
                day: "numeric",
                month: "short",
              })}{" "}
            {returnDate &&
              " - " +
                returnDate.toLocaleDateString("en-UK", {
                  weekday: "short",
                  day: "numeric",
                  month: "short",
                })}
          </h3>
          <p className="fw-bold fs-5">
            {departDate &&
              returnDate &&
              "Cheapest Total: " + calcTotal(departDate, returnDate) + " €"}
          </p>
        </Col>
        <Col sm={5} className="text-md-end text-center">
          <Form method="post">
            <input type="hidden" name="departDate" value={departDate} />
            <input type="hidden" name="returnDate" value={returnDate} />
            <Button
              variant="dark"
              type="submit"
              className="my-4 w-75"
              disabled={isSubmitting || !departDate || !returnDate}
            >
              {isSubmitting ? (
                <>
                  <Spinner
                    as="span"
                    animation="border"
                    size="sm"
                    role="status"
                    aria-hidden="true"
                  />
                  <span className="ms-2">Finding Flights...</span>
                </>
              ) : (
                "Find Flights"
              )}
            </Button>
          </Form>
        </Col>
      </Row>
    </div>
  );
}
