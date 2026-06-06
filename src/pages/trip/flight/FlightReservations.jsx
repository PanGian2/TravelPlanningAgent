import { Button } from "react-bootstrap";
import { useEffect, useState } from "react";
import FlightModal from "./FlightModal";
import DraggableList from "../../../components/DraggableList";
import { useActionData } from "react-router-dom";
import { deleteFlight, updateFlight } from "../../../controller/flight";
import EditFlightCard from "./EditFlightCard";
import FlightInfoCard from "./FlightInfoCard";

export default function FlightReservations({ flightInformation }) {
  const actionData = useActionData();
  const error =
    actionData?.name === "actionError" && actionData?.intent === "addFlight"
      ? actionData
      : null;
  const addedFlight = actionData?.name === "addFlight" ? actionData.data : null;
  const [modalError, setModalError] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [flightInfo, setFlightInfo] = useState(flightInformation || []);
  const [editMode, setEditMode] = useState({}); // Object to track which card is in edit mode

  const toggleEditMode = (flightId) => {
    setEditMode((prev) => ({ ...prev, [flightId]: !prev[flightId] }));
  };

  useEffect(() => {
    if (error) {
      setModalError(error);
      setShowModal(error !== null);
    }
    if (addedFlight) {
      setFlightInfo((prev) => [...prev, addedFlight]);
    }
  }, [error, addedFlight]);

  const handleDragEnd = (result) => {
    if (!result.destination) return;

    const reorderedItems = Array.from(flightInfo);
    const [movedItem] = reorderedItems.splice(result.source.index, 1);
    reorderedItems.splice(result.destination.index, 0, movedItem);

    setFlightInfo(reorderedItems);
  };

  const handleRemoveFlight = async (flightId) => {
    // Remove the itinerary entry
    const { error } = await deleteFlight(flightId);
    if (error) {
      console.log(error.error);
      return;
    }
    setFlightInfo(flightInfo.filter((flight) => flight.id !== flightId));
    return { error: null };
  };

  const handleUpdateFlight = async (flight, id) => {
    let data = flight;
    if (flight.departure_time || flight.arrival_time) {
      const key = flight.departure_time ? "departure_time" : "arrival_time";
      const value = flight[key];

      const time = new Date(
        Date.UTC(
          value.getFullYear(),
          value.getMonth(),
          value.getDate(),
          value.getHours(),
          value.getMinutes()
        )
      );
      data = { [key]: time };
    }
    const { error } = await updateFlight(data, id);
    if (error) {
      return { error: error };
    }
    setFlightInfo((prev) =>
      prev.map((item) => (item.id === id ? { ...item, ...flight } : item))
    );
    return { error: null };
  };

  const getFlightCardProps = (item) => ({
    toggleEditMode: () => toggleEditMode(item.id),
    onRemoveItem: handleRemoveFlight,
    onUpdateItem: handleUpdateFlight,
  });
  return (
    <section id="flightReservation">
      <FlightModal
        show={showModal}
        error={modalError}
        handleClose={() => setShowModal(false)}
      />

      {flightInfo && flightInfo.length > 0 && (
        <DraggableList
          items={flightInfo}
          CardComponent={({ item, index }) =>
            editMode[item.id] ? (
              <EditFlightCard
                item={item}
                index={index}
                {...getFlightCardProps(item)}
              />
            ) : (
              <FlightInfoCard
                item={item}
                index={index}
                {...getFlightCardProps(item)}
              />
            )
          }
          onDragEnd={handleDragEnd}
        />
      )}
      <Button
        variant="outline-dark"
        size="sm"
        onClick={() => setShowModal(true)}
      >
        Add Flight Reservation
      </Button>
    </section>
  );
}
