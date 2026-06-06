import supabase from "./supabase";

export async function getItinerariesByTripId(tripId) {
  try {
    const { data, error, status } = await supabase
      .from("itineraries_with_activity")
      .select("*")
      .eq("trip_id", tripId);
    if (error) {
      throw {
        statusCode: status,
        error: error.message,
      };
    }
    return { data: data, statusCode: status };
  } catch (error) {
    return {
      statusCode: error.statusCode,
      error: error.error,
    };
  }
}

export async function addItinerary(activity) {
  try {
    const { data, error, status } = await supabase
      .from("itineraries")
      .insert(activity)
      .select();
    if (error) {
      throw {
        statusCode: status,
        error: error.message,
      };
    }
    return { data: data, statusCode: status };
  } catch (err) {
    console.error(err);
    return {
      statusCode: err.statusCode,
      error: err.error,
    };
  }
}

export async function updateActivityPositionsAndTimes(updatedActivities) {
  try {
    for (const activity of updatedActivities) {
      const { itinerary_id, position, start_time, end_time } = activity;
      const { error } = await supabase
        .from("itineraries")
        .update({
          position: position,
          start_time: start_time,
          end_time: end_time,
        })
        .eq("id", itinerary_id);
      if (error) {
        console.error(error);
        return null;
      }
    }
  } catch (error) {
    console.log(error);
    return null;
  }
}

export async function updateActivityPositions(updatedActivities) {
  try {
    for (const activity of updatedActivities) {
      const { itinerary_id, position } = activity;
      const { error } = await supabase
        .from("itineraries")
        .update({
          position: position,
        })
        .eq("id", itinerary_id);
      if (error) {
        console.error(error);
        return null;
      }
    }
  } catch (error) {
    console.log(error);
    return null;
  }
}

export async function updateItineraryTimeRange(startTime, endTime, id) {
  const { error } = await supabase
    .from("itineraries")
    .update({ start_time: startTime, end_time: endTime })
    .eq("id", id);
  if (error) {
    console.log(error.message);
    return null;
  }
  return true;
}

export async function removeItinerary(id) {
  try {
    const { error, status } = await supabase
      .from("itineraries")
      .delete()
      .eq("id", id);
    if (error) {
      throw {
        statusCode: status,
        error: error.message,
      };
    }
    return { statusCode: status };
  } catch (error) {
    return {
      statusCode: error.statusCode,
      error: error.error,
    };
  }
}
