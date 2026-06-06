import supabase from "./supabase";

export const getFlightsByTripId = async (tripId) => {
  try {
    const { data, error, status } = await supabase
      .from("flights")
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

export const createFlight = async (flight) => {
  try {
    const { data, status, error } = await supabase
      .from("flights")
      .insert([flight])
      .select();
    if (error) {
      throw {
        statusCode: status,
        error: error,
      };
    }
    return {
      statusCode: status,
      data: data[0],
    };
  } catch (error) {
    console.log(error);

    return {
      statusCode: error.statusCode,
      error: error.error,
    };
  }
};

export const updateFlight = async (flight, id) => {
  try {
    const { status, error } = await supabase
      .from("flights")
      .update(flight)
      .eq("id", id);
    if (error) {
      throw {
        statusCode: status,
        error: error.message,
      };
    }
    return {
      statusCode: status,
    };
  } catch (error) {
    return {
      statusCode: error.statusCode,
      error: error.error,
    };
  }
};

export const deleteFlight = async (id) => {
  try {
    const { error, status } = await supabase
      .from("flights")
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
};
