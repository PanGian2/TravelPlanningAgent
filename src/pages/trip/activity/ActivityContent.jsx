import HorizontalList from "../../../components/HorizontalList";
import ActivityCard from "./ActivityCard";

export default function ActivityContent({
  selectedActivities,
  destinationActivities,
  tripId,
  onAddActivity,
  tripDays,
  itineraryActivities,
  handleDaySelection,
  onRemoveActivity,
}) {
  return (
    <div>
      {selectedActivities &&
        selectedActivities.map((activity) => {
          return (
            <ActivityCard
              key={activity.id}
              activity={activity}
              tripDays={tripDays}
              itineraryActivities={itineraryActivities}
              handleDaySelection={handleDaySelection}
              onRemoveActivity={onRemoveActivity}
              tripId={tripId}
            />
          );
        })}

      <h3 className="fs-5 mt-4 mb-1 ms-1">Recommended Places</h3>
      <HorizontalList
        items={destinationActivities}
        tripId={tripId}
        onAddActivity={onAddActivity}
      />
    </div>
  );
}
