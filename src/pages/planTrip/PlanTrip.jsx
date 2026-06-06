import { useState } from "react";
import { Button, Col, Container, Form, Row, Spinner } from "react-bootstrap";
import FloatingLabel from "react-bootstrap/FloatingLabel";
import {
  Link,
  redirect,
  Form as RouterForm,
  useActionData,
  useNavigation,
} from "react-router-dom";
import { createTrip } from "../../controller/trip";
import { checkIfLocationExists } from "../../controller/activity";
import GooglePlacesAutocomplete from "react-google-places-autocomplete";
import supabase from "../../controller/supabase";
import { generateActivities } from "../../utils/placesUtils";

export const newTripAction = async ({ request }) => {
  const formData = await request.formData();
  const data = Object.fromEntries(formData);
  let errors = {};
  if (!data.destination) {
    errors.destination = "Destination is required";
  }
  if (!data.depart_date) {
    errors.departDate = "Departure date is required";
  }
  if (!data.return_date) {
    errors.returnDate = "Return date is required";
  }
  if (data.depart_date > data.return_date) {
    errors.returnDate = "Return date must be after departure date";
  }
  if (Object.keys(errors).length > 0) {
    return errors;
  }
  const {
    data: { user },
  } = await supabase.auth.getUser();
  data.user_id = user.id;
  const trip = await createTrip(data);
  if (trip.statusCode !== 201) {
    throw new Response(trip.error, { status: trip.statusCode });
  }

  const locationExists = await checkIfLocationExists(data.destination);
  if (locationExists.error) {
    throw new Response(locationExists.error, {
      status: locationExists.statusCode,
    });
  }

  if (!locationExists) {
    const result = await generateActivities(data.destination, trip.data.id);
    if (result.error) {
      throw new Response(result.error, { status: result.statusCode });
    }
  }
  return redirect("/trips/" + trip.data.id + "/preferences");
};

const PlanTrip = () => {
  const errors = useActionData();
  const navigation = useNavigation();
  const isSubmitting = navigation.state === "submitting";

  const bookingData = JSON.parse(sessionStorage.getItem("bookingData"));
  const [place, setPlace] = useState(
    bookingData ? bookingData.destination : null
  );

  return (
    <Container>
      <h1 className="my-4 text-center">Plan Your Trip</h1>
      <p className="fs-5 text-center mb-4">
        Have you booked your trip already? If so, fill the form below and start
        planning! If not, you can book your trip from scratch!
        <Link to="/trips/booking" className="text-decoration-none">
          <Button variant="outline-dark" size="sm" className="ms-2">
            Book your trip now!
          </Button>
        </Link>
      </p>
      <RouterForm method="post">
        <Form.Group className="my-3">
          {!bookingData && (
            <div>
              <GooglePlacesAutocomplete
                apiKey={import.meta.env.VITE_GOOGLE_PLACE_API_KEY}
                apiOptions={{
                  language: "en-US",
                }}
                autocompletionRequest={{
                  types: ["(cities)"],
                }}
                selectProps={{
                  place,
                  onChange: (place) => {
                    setPlace(place);
                  },
                  placeholder: "Destination *",
                  styles: {
                    container: (provided) => ({ ...provided, zIndex: 9999 }),
                  },
                  "aria-label": "Destination",
                }}
              />
              <input
                type="hidden"
                name="destination"
                value={place ? place.label : ""}
              />
              {errors?.destination && (
                <p style={{ color: "red" }}>{errors.destination}</p>
              )}
            </div>
          )}
          {bookingData && (
            <div>
              <FloatingLabel
                controlId="destinationFloating"
                label="Destination *"
              >
                <Form.Control
                  type="text"
                  name="destination"
                  defaultValue={place}
                />
              </FloatingLabel>
            </div>
          )}
        </Form.Group>
        <Row className="my-3 gy-3">
          <Col>
            <Form.Group>
              <FloatingLabel
                controlId="departDateFloating"
                label="Start Date *"
              >
                <Form.Control
                  type="date"
                  name="depart_date"
                  defaultValue={bookingData?.departDate}
                  min={new Date().toISOString().split("T")[0]}
                />
              </FloatingLabel>
              {errors?.departDate && (
                <p style={{ color: "red" }}>{errors.departDate}</p>
              )}
            </Form.Group>
          </Col>
          <Col>
            <Form.Group>
              <FloatingLabel controlId="returnDateFloating" label="End Date *">
                <Form.Control
                  type="date"
                  name="return_date"
                  defaultValue={bookingData?.returnDate}
                  min={new Date().toISOString().split("T")[0]}
                />
              </FloatingLabel>
              {errors?.returnDate && (
                <p style={{ color: "red" }}>{errors.returnDate}</p>
              )}
            </Form.Group>
          </Col>
        </Row>
        <div className="text-center my-4">
          <Button variant="dark" type="submit" disabled={isSubmitting}>
            {isSubmitting ? (
              <>
                <Spinner
                  as="span"
                  animation="border"
                  size="sm"
                  role="status"
                  aria-hidden="true"
                />
                <span className="ms-2">Creating Trip...</span>
              </>
            ) : (
              "Start Planning Your Trip 🚀"
            )}
          </Button>
        </div>
      </RouterForm>
      {isSubmitting && (
        <div className="mt-3 text-center">
          <Spinner animation="border" role="status" />
          <p>Creating your trip... Please wait!</p>
        </div>
      )}
    </Container>
  );
};

export default PlanTrip;
