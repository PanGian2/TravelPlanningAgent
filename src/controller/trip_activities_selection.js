import supabase from "./supabase";

export async function getTripActivitiesById(tripId) {
  const { data, error } = await supabase
    .from("selected_activities")
    .select("*")
    .eq("trip_id", tripId);
  if (error) {
    console.error(error);
    return null;
  }

  return data;
}

export async function addActivityToTrip(tripId, activityId) {
  const { data, error } = await supabase
    .from("trip_activity_selection")
    .insert({ trip_id: tripId, activity_id: activityId })
    .select();
  return { data, error };
}

export async function removeActivityFromTrip(tripId, activityId) {
  try {
    const { data, error, status } = await supabase
      .from("trip_activity_selection")
      .delete()
      .match({ trip_id: tripId, activity_id: activityId });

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
