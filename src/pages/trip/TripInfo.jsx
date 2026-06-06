import { Button, Col, Container, Image, Row, Spinner } from "react-bootstrap";
import {
  Link,
  useActionData,
  useLoaderData,
  useNavigate,
  useSubmit,
} from "react-router-dom";
import {
  formatDate,
  getFullDayNames,
  getNumberOfDays,
  toDefaultFormat,
} from "../../utils/formatDate";
import "../../styles/TripInfo.css";
import CustomAccordion from "../../components/CustomAccordion";
import FlightReservations from "./flight/FlightReservations";
import AccomondationReservations from "./accomondation/AccomondationResevations";
import { checkIfOwner, getTripById, updateTrip } from "../../controller/trip";
import { getActivitiesByTypeAndLocation } from "../../controller/activity";
import ActivityContent from "./activity/ActivityContent";
import { useCallback, useEffect, useMemo, useState } from "react";
import {
  addActivityToTrip,
  getTripActivitiesById,
} from "../../controller/trip_activities_selection";
import {
  addItinerary,
  getItinerariesByTripId,
  updateActivityPositions,
} from "../../controller/itinerary";
import { removeItinerary } from "../../controller/itinerary";
import ItineraryItems from "./itinerary/ItineraryItems";
import TripHeader from "./TripHeader";
import TripDetails from "./TripDetails";
import PlacesAutocomplete from "../../components/PlacesAutocomplete";
import Chatbot from "../../components/Chatbot";
import supabase from "../../controller/supabase";
import { createFlight, getFlightsByTripId } from "../../controller/flight";
import { getFlightData } from "../../utils/realtimeFlights";
import airlines from "airline-codes";
import {
  createAccomondation,
  getAccomondationsByTripId,
} from "../../controller/accomondation";
import { generateItinerary } from "../../geminiModel/GeminiModel2";
import { getWeatherForecast } from "../../utils/weather";
import TooltipOverlay from "../../components/TooltipOverlay";
import { PDFDownloadLink } from "@react-pdf/renderer";
import { ItineraryPDF } from "./itinerary/ItineraryPdf";
import { getPreferencesByTripId } from "../../controller/preferences";

const handleAddGenItinerary = async (formData, id) => {
  const itineraries = Object.fromEntries(formData);

  // Assuming you expect an itinerary in the form data
  const data = itineraries.itinerary ? JSON.parse(itineraries.itinerary) : [];

  const response = await addItinerary(data);
  if (response.statusCode === 201) {
    const updatedItinerary = await getItinerariesByTripId(id);
    return { name: "updatedItinerary", data: updatedItinerary.data };
  }
  return null;
};

const handleAddFlight = async (formData, id) => {
  const step = formData.get("step");
  let flight;
  if (step === "1") {
    const flightNumber = formData.get("flight_number");
    const departureDate = formData.get("departure_date");

    const { data: flightData, error } = await getFlightData(
      flightNumber,
      toDefaultFormat(departureDate)
    );

    if (error) {
      const actionError = {
        name: "actionError",
        message:
          "Unable to find the flight's information. Please fill in manually.",
        intent: "addFlight",
      };
      return actionError;
    }
    flight = flightData;
    flight.trip_id = parseInt(id);
  } else {
    const flightData = Object.fromEntries(formData);

    delete flightData.step;
    delete flightData.intent;
    flight = flightData;
    flight.airline =
      airlines
        .findWhere({
          iata: flightData.flight_number.slice(0, 2).toUpperCase(),
        })
        .get("name") || "Unknown Airline";
    const now = new Date();
    const [departureHours, departureMinutes] = flight.departure_time.split(":");
    flight.departure_time = new Date(
      now.getFullYear(),
      now.getMonth(),
      now.getDate(),
      departureHours,
      departureMinutes
    );
    const [arrivalHours, arrivalMinutes] = flight.arrival_time.split(":");
    flight.arrival_time = new Date(
      now.getFullYear(),
      now.getMonth(),
      now.getDate(),
      arrivalHours,
      arrivalMinutes
    );
  }

  const { data, err } = await createFlight(flight);
  if (err) {
    return {
      name: "actionError",
      message: "Something went wrong. Please try again.",
      intent: "addFlight",
    };
  }
  return {
    name: "addFlight",
    data: data,
  };
};

const handleAddAccommodation = async (formData, id) => {
  const accomondation = Object.fromEntries(formData);

  accomondation.trip_id = parseInt(id);
  delete accomondation.selectedDate;
  delete accomondation.intent;

  const { data, err } = await createAccomondation(accomondation);
  if (err) {
    return {
      name: "actionError",
      message: "Something went wrong. Please try again.",
      intent: "addAccomondation",
    };
  }
  return {
    name: "addAccomondation",
    data: data,
  };
};

const handlers = {
  addGeneratedItinerary: handleAddGenItinerary,
  addFlight: handleAddFlight,
  addAccomondation: handleAddAccommodation,
};

export const tripInfoAction = async ({ request, params }) => {
  const formData = await request.formData();
  const intent = formData.get("intent");
  const id = params.tripId;

  if (handlers[intent]) {
    return handlers[intent](formData, id);
  }
};

export const tripInfoLoader = async ({ params }) => {
  try {
    const id = params.tripId;
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) return null;
    const isOwner = await checkIfOwner(id, user.id);

    if (!isOwner) {
      return { error: true };
    }
    const trip = await getTripById(id);
    const promises = [
      getActivitiesByTypeAndLocation("Attraction", trip.destination),
      getActivitiesByTypeAndLocation("Restaurant", trip.destination),
      getActivitiesByTypeAndLocation("Cafe", trip.destination),
      getTripActivitiesById(id),
      getItinerariesByTripId(id),
      getFlightsByTripId(id),
      getAccomondationsByTripId(id),
      getPreferencesByTripId(id),
    ];

    const [
      attractionActivities,
      restaurantActivities,
      cafeActivities,
      tripActivities,
      itineraryActivities,
      tripFlights,
      tripAccomondations,
      tripPreferences,
    ] = await Promise.all(promises);

    return {
      trip,
      attractionActivities: attractionActivities.data,
      restaurantActivities: restaurantActivities.data,
      cafeActivities: cafeActivities.data,
      tripActivities,
      itineraryActivities: itineraryActivities.data,
      tripFlights: tripFlights.data,
      tripAccomondations: tripAccomondations.data,
      tripPreferences: tripPreferences.data,
    };
  } catch (error) {
    console.error("Error fetching trip data:", error);
    throw error;
  }
};

export default function TripInfo() {
  const {
    trip,
    attractionActivities,
    restaurantActivities,
    cafeActivities,
    tripActivities,
    itineraryActivities,
    tripFlights,
    tripAccomondations,
    tripPreferences,
    error,
  } = useLoaderData();
  const actionData = useActionData();

  const updatedItinerary =
    actionData?.name === "updatedItinerary" ? actionData.data : null;

  const submit = useSubmit();

  const [selectedItineraryActivities, setSelectedItineraryActivities] =
    useState(updatedItinerary ? updatedItinerary : itineraryActivities);

  const [selectedDestinationActivities, setSelectedDestinationActivities] =
    useState(tripActivities);

  const [budget, setBudget] = useState(trip?.budget);
  const [travellers, setTravellers] = useState({
    num_adults: trip?.num_adults,
    num_children: trip?.num_children,
    num_infants: trip?.num_infants,
  });
  const [generatingItinerary, setGeneratingItinerary] = useState(false);
  const [generationError, setGenerationError] = useState(false);
  const [weather, setWeather] = useState(false);
  const [userLocation, setUserLocation] = useState(null);

  const formattedDepartDate = formatDate(trip?.depart_date);
  const formattedReturnDate = formatDate(trip?.return_date);

  const tripDays = getFullDayNames(trip?.depart_date, trip?.return_date);

  const loadWeather = useCallback(
    async (forceRefresh = false) => {
      const data = await getWeatherForecast(
        forceRefresh,
        trip.destination,
        toDefaultFormat(trip.depart_date),
        toDefaultFormat(trip.return_date)
      );

      setWeather(data);
    },
    [trip.destination, trip.depart_date, trip.return_date]
  );

  const handleRemoveItinerary = useCallback(
    async (itinerary, dayNumber, activity) => {
      let itineraryEntry = itinerary;

      if (!itinerary) {
        itineraryEntry = selectedItineraryActivities.find(
          (item) =>
            item.activity.activity_id === activity.id &&
            item.day_number === dayNumber
        );

        if (!itineraryEntry) {
          console.error("No itinerary entry found for the activity");
          return;
        }
      }
      // Remove the itinerary entry
      await removeItinerary(itineraryEntry.itinerary_id);

      // Remove activity from the SelectedItinerary for the selected day
      const updatedActivities = selectedItineraryActivities
        .filter((item) => item.itinerary_id !== itineraryEntry.itinerary_id)
        .map((item) => {
          if (
            item.day_number === itineraryEntry.day_number &&
            item.position > itineraryEntry.position
          ) {
            return {
              ...item,
              position: item.position - 1, // Decrease position of subsequent activities
            };
          }
          return item;
        });

      setSelectedItineraryActivities(updatedActivities);
      await updateActivityPositions(updatedActivities);
    },
    [selectedItineraryActivities]
  );

  const handleAddItinerary = useCallback(
    async (itinerary, activity, day, position) => {
      try {
        const { data, error } = await addItinerary(itinerary);
        if (error) {
          throw new Error(error);
        }
        data[0].itinerary_id = data[0].id;
        delete data[0].id;
        delete data[0].activity_id;
        const addedItinerary = { ...data[0], activity: activity };
        // Update positions of existing activities in the database
        const updatedActivities = selectedItineraryActivities.map((item) => {
          if (item.day_number === day && item.position >= position) {
            return { ...item, position: item.position + 1 };
          }
          return { ...item };
        });

        // Insert the new activity in the correct position
        const finalActivities = [
          ...updatedActivities.slice(0, position - 1),
          addedItinerary,
          ...updatedActivities.slice(position - 1),
        ];

        // Update the client-side state
        setSelectedItineraryActivities(finalActivities);

        // Persist the position changes to the database
        await updateActivityPositions(finalActivities);
      } catch (error) {
        console.error("Error adding itinerary:", error);
      }
    },
    [selectedItineraryActivities]
  );

  const handleItineraryPositionChange = useCallback(
    async (reorderedItinerary) => {
      const otherActivities = selectedItineraryActivities.filter(
        (activity) => activity.day_number !== reorderedItinerary[0]?.day_number
      );
      const updatedItineraries = [...otherActivities, ...reorderedItinerary];
      setSelectedItineraryActivities(updatedItineraries);
      await updateActivityPositions(reorderedItinerary);
    },

    [selectedItineraryActivities]
  );

  const handleUpdateItinerary = useCallback(
    async (itinerary, startTime, endTime) => {
      setSelectedItineraryActivities((prevActivities) =>
        prevActivities.map((item) =>
          item.itinerary_id === itinerary.itinerary_id
            ? { ...item, start_time: startTime, end_time: endTime }
            : item
        )
      );
    },
    []
  );

  const itineraryItems = useMemo(() => {
    const days = getNumberOfDays(trip?.depart_date, trip?.return_date);
    return Array.from({ length: days + 1 }, (_, i) => {
      const sortedItinerary = selectedItineraryActivities
        .filter((itinerary) => itinerary.day_number === i + 1)
        .sort((a, b) => a.position - b.position);

      return {
        title: (
          <Row className="align-items-center">
            <Col xs={8} sm={10}>
              {tripDays[i]}
            </Col>
            <Col xs={4} sm={2}>
              {weather[i]?.icon && (
                <TooltipOverlay
                  child={
                    <Image src={weather[i]?.icon} className="w-50" fluid />
                  }
                  tooltip={weather[i].forecast}
                />
              )}
            </Col>
          </Row>
        ),
        content: (
          <ItineraryItems
            itineraries={sortedItinerary}
            trip={trip}
            restaurants={restaurantActivities}
            cafes={cafeActivities}
            onRemoveItinerary={handleRemoveItinerary}
            onAddItinerary={handleAddItinerary}
            onItineraryPositionChange={handleItineraryPositionChange}
            onUpdateItinerary={handleUpdateItinerary}
          />
        ),
      };
    });
  }, [
    trip,
    selectedItineraryActivities,
    weather,
    tripDays,
    restaurantActivities,
    cafeActivities,
    handleRemoveItinerary,
    handleAddItinerary,
    handleItineraryPositionChange,
    handleUpdateItinerary,
  ]);

  useEffect(() => {
    if (trip) loadWeather();
  }, [trip, loadWeather]);

  useEffect(() => {
    if (updatedItinerary) {
      setSelectedItineraryActivities(updatedItinerary);
    }
  }, [updatedItinerary]);

  useEffect(() => {
    const fetchLocation = () => {
      if (!navigator.geolocation) {
        console.log("Geolocation is not supported by your browser.");
        return;
      }

      navigator.geolocation.getCurrentPosition((position) => {
        const { latitude, longitude } = position.coords;
        setUserLocation({
          latitude: latitude,
          longitude: longitude,
        });
      });
    };
    fetchLocation();
  }, []);

  const navigate = useNavigate();
  useEffect(() => {
    if (error) {
      navigate("/home", {
        state: {
          message: "You do not have access to this trip",
          color: "danger",
        },
        replace: true,
      });
    }
  }, [error, navigate]); // Run effect whenever 'error' or 'navigate' changes

  if (error) return null;

  if (trip && !trip.destination_img) {
    updateTrip({ destination_img: trip.destination }, trip.id);
  }

  const handleAddActivity = async (newActivity) => {
    const { error } = await addActivityToTrip(trip.id, newActivity.id);
    if (error) {
      return console.log(error.message);
    }
    setSelectedDestinationActivities((prevActivities) => [
      ...prevActivities,
      newActivity,
    ]);
  };

  const handleRemoveActivity = (activity) => {
    setSelectedDestinationActivities((prevActivities) =>
      prevActivities.filter((item) => item.id !== activity.id)
    );
  };

  const handleDaySelection = async (activity, dayNumber, action) => {
    if (action === "add") {
      // Add activity to the itinerary for the selected day
      const position =
        selectedItineraryActivities.filter(
          (item) => item.day_number === dayNumber
        ).length + 1;
      const newItinerary = {
        activity_id: activity.id,
        day_number: dayNumber,
        start_time: null,
        end_time: null,
        position: position,
        trip_id: trip.id, // or use the actual trip_id
      };

      await handleAddItinerary(newItinerary, activity, dayNumber, position);
    } else if (action === "remove") {
      await handleRemoveItinerary(null, dayNumber, activity);
    }
  };

  const accordionItems = [
    {
      title: "Flights",
      content: <FlightReservations flightInformation={tripFlights} />,
    },
    {
      title: "Accommodations",
      content: (
        <AccomondationReservations accInformation={tripAccomondations} />
      ),
    },
    {
      title: "Places to Visit",
      content: (
        <div>
          <ActivityContent
            selectedActivities={selectedDestinationActivities.filter(
              (activity) => activity.type === "Attraction"
            )}
            destinationActivities={attractionActivities}
            tripId={trip.id}
            onAddActivity={handleAddActivity}
            tripDays={tripDays}
            itineraryActivities={selectedItineraryActivities}
            handleDaySelection={handleDaySelection}
            onRemoveActivity={handleRemoveActivity}
          />
          <PlacesAutocomplete
            latitude={attractionActivities[0]?.lat}
            longitude={attractionActivities[0]?.lng}
            location={trip.destination}
            type="Attraction"
            activities={attractionActivities}
            handleAddActivity={handleAddActivity}
          />
        </div>
      ),
    },
    {
      title: "Restaurants",
      content: (
        <div>
          <ActivityContent
            selectedActivities={selectedDestinationActivities.filter(
              (activity) => activity.type === "Restaurant"
            )}
            destinationActivities={restaurantActivities}
            tripId={trip.id}
            onAddActivity={handleAddActivity}
            tripDays={tripDays}
            itineraryActivities={selectedItineraryActivities}
            handleDaySelection={handleDaySelection}
            onRemoveActivity={handleRemoveActivity}
          />
          <PlacesAutocomplete
            latitude={attractionActivities[0]?.lat}
            longitude={attractionActivities[0]?.lng}
            location={trip.destination}
            type="Restaurant"
            activities={restaurantActivities}
            handleAddActivity={handleAddActivity}
          />
        </div>
      ),
    },
    {
      title: "Cafes",
      content: (
        <div>
          <ActivityContent
            selectedActivities={selectedDestinationActivities.filter(
              (activity) => activity.type === "Cafe"
            )}
            destinationActivities={cafeActivities}
            tripId={trip.id}
            onAddActivity={handleAddActivity}
            tripDays={tripDays}
            itineraryActivities={selectedItineraryActivities}
            handleDaySelection={handleDaySelection}
            onRemoveActivity={handleRemoveActivity}
          />
          <PlacesAutocomplete
            latitude={attractionActivities[0]?.lat}
            longitude={attractionActivities[0]?.lng}
            location={trip.destination}
            type="Cafe"
            activities={cafeActivities}
            handleAddActivity={handleAddActivity}
          />
        </div>
      ),
    },
  ];

  const handleGenerateItinerary = async () => {
    setGeneratingItinerary(true);

    const attractionNames = attractionActivities.map((activity) => ({
      id: activity.id,
      name: activity.name,
    }));
    await loadWeather(true);
    try {
      const itinerary = await generateItinerary(
        trip,
        tripPreferences,
        attractionNames,
        weather
      );

      itinerary.forEach((element) => {
        element.trip_id = trip.id;
      });

      submit(
        {
          itinerary: JSON.stringify(itinerary),
          intent: "addGeneratedItinerary",
        },
        { method: "post" }
      );
    } catch (e) {
      setGenerationError(true);
      return;
    } finally {
      setGeneratingItinerary(false);
    }
  };
  // aiMap(trip?.destination);
  return (
    trip && (
      <>
        <Image
          src={attractionActivities[0]?.img}
          className="destPhoto"
          alt={trip.destination}
        />
        <Container>
          <TripHeader
            trip={trip}
            budget={budget}
            travellers={travellers}
            departDate={formattedDepartDate}
            returnDate={formattedReturnDate}
          />
          <section className="my-5">
            <TripDetails setBudget={setBudget} setTravellers={setTravellers} />
          </section>
          <CustomAccordion items={accordionItems} />
          {/* <section id="aiMap"></section> */}
          {!tripPreferences ||
            (tripPreferences.length === 0 && (
              <section className="my-5">
                <h2 className="mb-3">Traveller Pesonality Quiz</h2>
                <p className="fs-6 my-3">
                  Answer a few questions to help Odysseus understand your travel
                  style and preferences. This will help him create a more
                  personalized itinerary for you.
                </p>
                <Button variant="dark">
                  <Link
                    to={"/trips/" + trip.id + "/preferences"}
                    className="text-decoration-none text-light"
                  >
                    Take the Quiz
                  </Link>
                </Button>
              </section>
            ))}

          <Row as={"section"}>
            <Col>
              <h2>Itinerary</h2>
            </Col>
            {selectedItineraryActivities.length > 0 && (
              <Col className="text-end">
                <PDFDownloadLink
                  document={
                    <ItineraryPDF
                      itineraries={selectedItineraryActivities}
                      trip={trip}
                    />
                  }
                  fileName={`${trip.destination}-itinerary.pdf`}
                >
                  {({ loading }) => (
                    <button className="btn btn-primary mt-3" disabled={loading}>
                      {loading ? "Generating PDF..." : "Download PDF"}
                    </button>
                  )}
                </PDFDownloadLink>
              </Col>
            )}

            {selectedItineraryActivities.length === 0 && (
              <div className="mt-3 mb-5 fs-5">
                Start adding activities to your itinerary or{" "}
                <span>
                  <Button
                    variant="outline-dark"
                    size="sm"
                    className="fs-6 py-1"
                    onClick={handleGenerateItinerary}
                  >
                    {generatingItinerary ? (
                      <>
                        <Spinner
                          animation="border"
                          size="sm"
                          role="status"
                          className="me-1"
                        />
                        <span className="visually-hidden">Loading...</span>
                        generating...
                      </>
                    ) : (
                      "generate"
                    )}
                  </Button>
                </span>{" "}
                one with the help of Odysseus!
                {generatingItinerary && (
                  <p className="mt-1 fw-bold">
                    Generating the itinerary for you...
                  </p>
                )}
                {generationError && (
                  <p className="mt-1 fw-bold">
                    Something went wrong. Please try again!
                  </p>
                )}
              </div>
            )}
            {selectedItineraryActivities.length > 0 && (
              <CustomAccordion items={itineraryItems} />
            )}
          </Row>
          <section>
            <Chatbot
              trip={trip}
              weather={weather}
              userLocation={userLocation}
            />
          </section>
        </Container>
      </>
    )
  );
}
