import { createBrowserRouter } from "react-router-dom";
import BookingPage, { bookingAction } from "../pages/booking/BookingPage";
import FlightResults, { flightsLoader } from "../pages/flight/FlightResults";
import AccomondationResults, {
  accomondationLoader,
} from "../pages/accomondation/AccomondationResults";
import App from "../App";
import PlanTrip, { newTripAction } from "../pages/planTrip/PlanTrip";
import TripInfo, {
  tripInfoAction,
  tripInfoLoader,
} from "../pages/trip/TripInfo";
import Login from "../pages/Login";
import LandingPage from "../pages/landing/LandingPage";
import HomePage, { homepageLoader } from "../pages/home/HomePage";
import ProtectedRoute from "./ProtectedRoute";
import Logout from "../pages/Logout";
import PriceCalendar, {
  priceCalendarAction,
  priceCalendarLoader,
} from "../pages/flight/PriceCalendar";
import BookingLayout from "../pages/booking/BookingLayout";
import TripLayout from "../pages/trip/TripLayout";
import { deleteTripAction } from "../pages/trip/deleteTrip";
import ErrorPage from "../layouts/ErrorPage";
import QuizForm, { travelQuizAction } from "../pages/TravelQuiz";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    errorElement: <ErrorPage />,
    children: [
      { index: true, element: <LandingPage /> },
      {
        path: "signup",
        element: <Login />,
      },
      {
        path: "signout",
        element: <Logout />,
      },
      {
        path: "home",
        element: (
          <ProtectedRoute>
            <HomePage />
          </ProtectedRoute>
        ),
        loader: homepageLoader,
      },
      {
        path: "trips",
        element: (
          <ProtectedRoute>
            <TripLayout />
          </ProtectedRoute>
        ),
        children: [
          {
            path: ":tripId",
            element: (
              <ProtectedRoute>
                <TripInfo />
              </ProtectedRoute>
            ),
            loader: tripInfoLoader,
            action: tripInfoAction,
          },
          {
            path: ":tripId/destroy",
            action: deleteTripAction,
          },
          {
            path: ":tripId/preferences",
            element: <QuizForm />,
            action: travelQuizAction,
          },
          {
            path: "new",
            element: <PlanTrip />,
            action: newTripAction,
          },
          {
            path: "booking",
            element: <BookingLayout />,
            children: [
              {
                index: true,
                element: <BookingPage />,
                action: bookingAction,
              },
              {
                path: "flights",
                element: <FlightResults />,
                loader: flightsLoader,
              },
              {
                path: "accomondations",
                element: <AccomondationResults />,
                loader: accomondationLoader,
              },
              {
                path: "flight-calendar",
                element: <PriceCalendar />,
                loader: priceCalendarLoader,
                action: priceCalendarAction,
              },
            ],
          },
        ],
      },
    ],
  },
]);
