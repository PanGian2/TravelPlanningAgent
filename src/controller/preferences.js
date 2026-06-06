import supabase from "./supabase";

export const getPreferencesByTripId = async (tripId) => {
  try {
    const { data, error, status } = await supabase
      .from("preferences")
      .select("*")
      .eq("trip_id", tripId);
    if (error) {
      throw {
        statusCode: status,
        error: error.message,
      };
    }
    return {
      statusCode: status,
      data: data,
    };
  } catch (error) {
    return {
      statusCode: error.statusCode,
      error: error.error,
    };
  }
};

export const createPreference = async (preference) => {
  try {
    const { data, error, status } = await supabase
      .from("preferences")
      .insert([preference])
      .select();

    if (error) {
      throw {
        statusCode: status,
        error: error.message,
      };
    }
    return {
      statusCode: status,
      data: data,
    };
  } catch (error) {
    return {
      statusCode: error.statusCode,
      error: error.error,
    };
  }
};
