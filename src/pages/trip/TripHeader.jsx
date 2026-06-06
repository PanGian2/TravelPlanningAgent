export default function TripHeader({
  trip,
  budget,
  travellers,
  departDate,
  returnDate,
}) {
  return (
    <>
      <h1 className="text-center my-3">Trip to {trip.destination}</h1>
      <h2 className="fs-3 text-center">
        {departDate} - {returnDate}
      </h2>
      <section className="d-flex gap-3 align-items-center justify-content-evenly mt-2">
        {budget && (
          <div className="border rounded-5 p-2 bg-secondary-subtle text-center">
            💵 {budget} Budget
          </div>
        )}
        {travellers.num_adults && (
          <div className="border rounded-5 p-2 bg-secondary-subtle text-center">
            🧳 {travellers.num_adults} Adults
          </div>
        )}
        {travellers.num_children > 0 && (
          <div className="border rounded-5 p-2 bg-secondary-subtle text-center">
            🎈 {travellers.num_children} Children
          </div>
        )}
        {travellers.num_infants > 0 && (
          <p className="border rounded-5 p-2 bg-secondary-subtle text-center">
            🧸 {travellers.num_infants} Infants
          </p>
        )}
      </section>
    </>
  );
}
