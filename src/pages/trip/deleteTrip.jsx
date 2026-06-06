import { redirect } from "react-router-dom";
import { deleteTrip } from "../../controller/trip";

export async function deleteTripAction({ params }) {
  const result = await deleteTrip(params.tripId);
  if (result.error) {
    throw new Error(result.error, { status: result.statusCode });
  }
  return redirect("/home");
}
