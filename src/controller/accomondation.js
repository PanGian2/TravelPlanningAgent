import supabase from "./supabase";

export const getAccomondationsByTripId = async (tripId) => {
  try {
    const { data, error, status } = await supabase
      .from("accomondations")
      .select("*")
      .eq("trip_id", tripId);
    if (error) {
      throw {
        statusCode: status,
        message: error.message,
      };
    }
    return {
      statusCode: status,
      data: data,
    };
  } catch (error) {
    return {
      statusCode: error.statusCode,
      error: error.message,
    };
  }
};

export const createAccomondation = async (acc) => {
  try {
    const { data, status, error } = await supabase
      .from("accomondations")
      .insert([acc])
      .select();
    if (error) {
      throw {
        statusCode: status,
        message: error.message,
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
      error: error.message,
    };
  }
};

export const updateAccomondation = async (acc, id) => {
  try {
    const { status, error } = await supabase
      .from("accomondations")
      .update(acc)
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

export const deleteAccomondation = async (id) => {
  try {
    const { error, status } = await supabase
      .from("accomondations")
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
