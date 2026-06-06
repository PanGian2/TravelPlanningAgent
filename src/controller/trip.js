import supabase from "./supabase";

export async function getTripById(id) {
  const { data, error } = await supabase.from("trips").select("*").eq("id", id);
  if (error) {
    console.error(error);
    return null;
  }
  return data[0];
}

export async function getTripsByUserId(userId) {
  try {
    const { data, error, status } = await supabase
      .from("trips")
      .select("*")
      .eq("user_id", userId)
      .order("depart_date", { ascending: false });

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
}

export async function checkIfOwner(tripId, userId) {
  try {
    const { data, error, status } = await supabase
      .from("trips")
      .select("*")
      .eq("id", tripId)
      .eq("user_id", userId);
    if (error) {
      throw {
        statusCode: status,
        error: error.message,
      };
    }
    return data.length > 0;
  } catch (error) {
    console.log(error);

    return false;
  }
}

export async function createTrip(trip) {
  try {
    const { data, status, error } = await supabase
      .from("trips")
      .insert([trip])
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
    console.error(error);
    return {
      statusCode: error.statusCode,
      error: error.error,
    };
  }
}

export const updateTrip = async (trip, id) => {
  try {
    const { status, error } = await supabase
      .from("trips")
      .update(trip)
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
    console.error(error);
    return {
      statusCode: error.status,
      error: error.error,
    };
  }
};

export const deleteTrip = async (id) => {
  try {
    const { error, status } = await supabase
      .from("trips")
      .delete()
      .eq("id", id);
    if (error) {
      throw {
        statusCode: status,
        error: error.message,
      };
    }
    return true;
  } catch (error) {
    return {
      statusCode: error.status,
      error: error.error,
    };
  }
};
