import { useState } from "react";
import ItineraryCard from "./ItineraryCard";
import DraggableList from "../../../components/DraggableList";
import { Nav } from "react-bootstrap";
import ItineraryMap from "./ItineraryMap";
import { addActivity } from "../../../controller/activity";

const getItineraryCardProps = (
  trip,
  onRemoveItinerary,
  handleAddItinerary,
  onUpdateItinerary
) => ({
  trip,
  onRemoveItinerary,
  onAddItinerary: handleAddItinerary,
  onUpdateItinerary,
});

export default function ItineraryItems({
  itineraries,
  trip,
  restaurants,
  cafes,
  onRemoveItinerary,
  onAddItinerary,
  onItineraryPositionChange,
  onUpdateItinerary,
}) {
  const [activeTab, setActiveTab] = useState("map");

  const handleTabSelect = (key) => {
    setActiveTab(key);
  };

  const handleDragEnd = async (result) => {
    const { destination, source } = result;
    if (!destination) return;

    if (
      destination.droppableId === source.droppableId &&
      destination.index === source.index
    )
      return;

    // Create a copy of the activities for reordering
    const reorderedItems = Array.from(itineraries);

    // Remove the moved item and reinsert it at the new position
    const [movedItem] = reorderedItems.splice(source.index, 1);
    reorderedItems.splice(destination.index, 0, movedItem);

    // Update positions and times sequentially
    const updatedActivities = reorderedItems.map((item, index) => ({
      ...item,
      position: index + 1,
    }));

    onItineraryPositionChange(updatedActivities);
  };

  const handleAddItinerary = async (activity, day, position) => {
    let newItinerary;
    let addedActivity;
    const activityExists =
      restaurants.find((item) => item.name === activity.name) ||
      cafes.find((item) => item.name === activity.name);

    if (activityExists) {
      addedActivity = { ...activityExists, activity_id: activityExists.id };
      newItinerary = {
        activity_id: activityExists.id,
        day_number: day,
        start_time: null,
        end_time: null,
        position: position,
        trip_id: trip.id,
      };
    } else {
      const lat = activity.lat;
      const lng = activity.lng;
      delete activity.lat;
      delete activity.lng;
      const newActivity = await addActivity(activity);
      addedActivity = newActivity.data;
      addedActivity.activity_id = newActivity.data.id;
      delete addedActivity.id;
      delete addedActivity.geography;
      addedActivity.lat = lat;
      addedActivity.lng = lng;

      newItinerary = {
        activity_id: addedActivity.activity_id,
        day_number: day,
        start_time: null,
        end_time: null,
        position: position,
        trip_id: trip.id, // or use the actual trip_id
      };
    }
    delete addedActivity.id;
    await onAddItinerary(newItinerary, addedActivity, day, position);
  };

  return (
    <>
      <Nav
        variant="pills"
        defaultActiveKey={activeTab}
        onSelect={handleTabSelect}
        className="tab-nav"
      >
        <Nav.Item>
          <Nav.Link
            eventKey="map"
            active={activeTab === "map"}
            className="text-decoration-none"
          >
            Map
          </Nav.Link>
        </Nav.Item>
        <Nav.Item>
          <Nav.Link
            eventKey="info"
            active={activeTab === "info"}
            className="text-decoration-none"
          >
            Details
          </Nav.Link>
        </Nav.Item>
      </Nav>

      {activeTab === "info" && (
        <div className="details-tab">
          <DraggableList
            items={itineraries}
            CardComponent={ItineraryCard}
            onDragEnd={handleDragEnd}
            getAdditionalProps={() =>
              getItineraryCardProps(
                trip,
                onRemoveItinerary,
                handleAddItinerary,
                onUpdateItinerary
              )
            }
          />
        </div>
      )}
      {activeTab === "map" && <ItineraryMap locations={itineraries} />}
    </>
  );
}
