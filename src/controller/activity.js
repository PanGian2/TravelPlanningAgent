import supabase from "./supabase";

export async function getActivitiesByLocation(location) {
  const { data, error } = await supabase
    .from("activities")
    .select("*, get_lat_long (geography) as lat_long")
    .eq("location", location);
  if (error) {
    console.error(error);
    return null;
  }
  return data;
}

export async function getActivitiesByTypeAndLocation(type, location) {
  try {
    const { data, error, status } = await supabase
      .rpc("get_activities_with_lat_long")
      .eq("type", type)
      .eq("location", location);

    if (error) {
      throw {
        statusCode: status,
        error: error.message,
      };
    }
    return {
      data: data,
      statusCode: status,
    };
  } catch (error) {
    console.log(error.error);
    return {
      statusCode: error.statusCode,
      error: error.error,
    };
  }
}

export async function checkIfLocationExists(location) {
  try {
    const { data, error, status } = await supabase
      .from("activities")
      .select("location")
      .eq("location", location);
    if (error) {
      throw {
        statusCode: status,
        error: error.message,
      };
    }
    return data.length > 0;
  } catch (error) {
    return {
      statusCode: error.statusCode,
      error: error.error,
    };
  }
}

export async function getActivityById(id) {
  const { data, error } = await supabase
    .from("activities")
    .select("*")
    .eq("id", id);
  if (error) {
    console.error(error);
    return null;
  }
  return data[0];
}

export async function addActivity(activity) {
  try {
    const { data, status, error } = await supabase
      .from("activities")
      .insert(activity)
      .select();

    if (error) {
      throw {
        statusCode: status,
        error: error,
      };
    }
    return { data: data[0], statusCode: status };
  } catch (err) {
    console.error(err);
    return {
      statusCode: err.statusCode,
      error: err.error,
    };
  }
}

export async function updateActivity(activity) {
  const { error } = await supabase
    .from("activities")
    .update({
      name: activity.name,
      description: activity.description,
      location: activity.location,
      category: activity.category,
      image: activity.image,
      price: activity.price,
      duration: activity.duration,
      rating: activity.rating,
    })
    .eq("id", activity.id);
  if (error) {
    console.error(error);
    return null;
  }
  return true;
}

export async function deleteActivity(id) {
  const { error } = await supabase.from("activities").delete().eq("id", id);

  if (error) {
    console.error(error);
    return null;
  }
  return true;
}

export async function getActivitiesByCategory(category) {
  const { data, error } = await supabase
    .from("activities")
    .select("*")
    .eq("category", category);
  if (error) {
    console.error(error);
    return null;
  }
  return data;
}
