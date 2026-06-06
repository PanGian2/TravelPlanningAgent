import axios from "axios";

const apiKey = import.meta.env.VITE_MAGIC_API_KEY;

export const getFlightData = async (flightCode, departure) => {
  const url = `https://api.magicapi.dev/api/v1/aedbx/aerodatabox/flights/Number/${flightCode.trim()}/${departure}?withAircraftImage=false&withLocation=false`;
  try {
    const options = {
      method: "GET",
      url: url,
      headers: {
        "x-magicapi-key": apiKey,
      },
    };

    const response = await axios.request(options);

    const flightData = response.data.map((flight) => {
      return {
        flight_number: flightCode,
        airline: flight.airline.name,
        departure_time: flight.departure.scheduledTime.local,
        departure_date: departure,
        arrival_time: flight.arrival.scheduledTime.local,
        origin_code: flight.departure.airport.iata,
        destination_code: flight.arrival.airport.iata,
        origin: flight.departure.airport.municipalityName,
        destination: flight.arrival.airport.municipalityName,
      };
    });

    return { data: flightData[0] };
  } catch (error) {
    return { error: true };
  }
};
