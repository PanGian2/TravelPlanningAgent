import { useEffect, useState } from "react";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import Button from "react-bootstrap/Button";
import {
  travelOptions,
  budgetOptions,
  dateOptions,
} from "../../utils/travellerOptions";
import "../../styles/BookingPage.css";
import {
  redirect,
  Form as RouterForm,
  useActionData,
  useNavigation,
} from "react-router-dom";
import InputCard from "./InputCard";
import {
  FlexibleDateForm,
  NumberOfPeopleForm,
  SpecificDateForm,
} from "./SubForms";
import GooglePlacesAutocomplete from "react-google-places-autocomplete";
import { Spinner } from "react-bootstrap";

export const bookingAction = async ({ request }) => {
  const formData = await request.formData();
  const data = Object.fromEntries(formData);
  let errors = {};
  if (!data.origin) {
    errors.origin = "Origin is required";
  }
  if (!data.destination) {
    errors.destination = "Destination is required";
  }
  if (!data.dateOption) {
    errors.dateOption = "You must select an option";
  }
  if (!data.numPeople) {
    errors.numPeople = "You must select an option";
  }
  if (!data.budget) {
    errors.budget = "You must select an option";
  }
  if (Object.keys(errors).length > 0) {
    return errors;
  }

  if (data.numPeople == 1 || data.numPeople == 2) {
    data.numAdults = parseInt(data.numPeople);
    data.numChildren = 0;
    data.numInfants = 0;
  }
  delete data.numPeople;
  sessionStorage.setItem("bookingData", JSON.stringify(data));
  if (data.dateOption == 1) {
    return redirect("/trips/booking/flights");
  }
  return redirect("/trips/booking/flight-calendar");
};

export default function BookingPage() {
  const errors = useActionData();

  const [origin, setOrigin] = useState();
  const [destination, setDestination] = useState();
  const [formData, setFormData] = useState([]);
  const navigation = useNavigation();
  const isSubmitting = navigation.state === "loading";

  const handleInputChange = (name, value) => {
    setFormData({ ...formData, [name]: value });
  };

  useEffect(() => {}, [formData]);

  useEffect(() => {
    if (errors) {
      // Scroll to the top when errors are present
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, [errors]); // Trigger effect when errors change

  return (
    <>
      <h1 className="text-center my-4">Tell us your travel preferences</h1>
      <p className="mt-3 fs-6">
        This is where you can tell us about your travel preferences. We will use
        this information to find the best flights and accomodation options for
        you. Please fill in the form below.
      </p>

      <RouterForm method="post">
        <section>
          <Row className="align-items-end">
            <Col>
              <h2 className="fs-3 my-3 lh-base">
                Where are you departing from?
              </h2>
              <GooglePlacesAutocomplete
                apiKey={import.meta.env.VITE_GOOGLE_PLACE_API_KEY}
                apiOptions={{
                  language: "en-US",
                }}
                autocompletionRequest={{
                  types: ["(cities)"],
                }}
                selectProps={{
                  origin,
                  onChange: (origin) => {
                    setOrigin(origin);
                  },
                  placeholder: "Ex. Athens",
                  "aria-label": "Origin",
                  styles: {
                    container: (provided) => ({ ...provided, zIndex: 9999 }),
                  },
                }}
              />
              <input
                type="hidden"
                name="origin"
                value={origin ? origin.label : ""}
              />
              {errors?.origin && (
                <p style={{ color: "red" }}>{errors.origin}</p>
              )}
            </Col>
            <Col>
              <h2 className="fs-3 my-3 lh-base">
                What is the destination of choice?
              </h2>
              <GooglePlacesAutocomplete
                apiKey={import.meta.env.VITE_GOOGLE_PLACE_API_KEY}
                apiOptions={{
                  language: "en-US",
                }}
                autocompletionRequest={{
                  types: ["(cities)"],
                }}
                selectProps={{
                  destination,
                  onChange: (destination) => {
                    setDestination(destination);
                  },
                  placeholder: "Ex. Paris",
                  "aria-label": "Destination",
                  styles: {
                    container: (provided) => ({ ...provided, zIndex: 9999 }),
                  },
                }}
              />
              <input
                type="hidden"
                name="destination"
                value={destination ? destination.label : ""}
              />
              {errors?.destination && (
                <p style={{ color: "red" }}>{errors.destination}</p>
              )}
            </Col>
          </Row>
        </section>
        <section className="mt-4">
          <h2 className="fs-3 my-3">When will you be travelling?</h2>
          <Row className="g-4">
            {dateOptions.map((item, index) => (
              <InputCard
                key={index}
                item={item}
                formData={formData}
                handleInputChange={handleInputChange}
                formKey={"dateOption"}
              />
            ))}
          </Row>
          {formData?.dateOption === 1 ? (
            <SpecificDateForm />
          ) : formData?.dateOption === 2 ? (
            <FlexibleDateForm />
          ) : null}
          {errors?.dateOption && (
            <p className="mt-1" style={{ color: "red" }}>
              {errors.dateOption}
            </p>
          )}
        </section>

        <section className="my-5">
          <h2 className="fs-3 my-3">With whom are you travelling?</h2>
          <Row className="g-4">
            {travelOptions.map((item, index) => (
              <InputCard
                key={index}
                item={item}
                formData={formData}
                handleInputChange={handleInputChange}
                formKey={"numPeople"}
              />
            ))}
          </Row>
          {formData?.numPeople === 3 ? (
            <NumberOfPeopleForm numPeople={formData.numPeople} />
          ) : formData?.numPeople === 5 ? (
            <NumberOfPeopleForm numPeople={formData.numPeople} />
          ) : null}
          {errors?.numPeople && (
            <p className="mt-1" style={{ color: "red" }}>
              {errors.numPeople}
            </p>
          )}
        </section>
        <section className="my-5">
          <h2 className="fs-3 my-3">What is your budget?</h2>
          <Row className="g-4">
            {budgetOptions.map((item, index) => (
              <InputCard
                key={index}
                item={item}
                formData={formData}
                handleInputChange={handleInputChange}
                formKey={"budget"}
              />
            ))}
          </Row>
          {errors?.budget && (
            <p className="mt-1" style={{ color: "red" }}>
              {errors.budget}
            </p>
          )}
        </section>
        <div className="my-3 text-center">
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
                <span className="ms-2">Finding Flights...</span>
              </>
            ) : (
              "Find Flights ✈️"
            )}
          </Button>
        </div>
      </RouterForm>
    </>
  );
}
