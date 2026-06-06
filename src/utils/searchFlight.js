import axios from "axios";

// Function to generate Skyscanner URL based on IDs
function generateSkyscannerUrl(
  itineraryId,
  leg1,
  leg2,
  numAdults,
  numChildren,
  numInfants
) {
  let url =
    `https://www.skyscanner.com/transport/flights/${leg1.origin.displayCode}/${leg2.origin.displayCode}/` +
    `${itineraryId.split("|")[0].split("-")[1].substring(0, 6)}/${itineraryId
      .split("|")[1]
      .split("-")[1]
      .substring(0, 6)}` +
    `/config/${itineraryId}`;

  // Append query parameters for passengers
  url += `?adultsv2=${numAdults}&children=${numChildren}&infants=${numInfants}`;
  return url;
}

function generateSearchSkyscannerUrl(
  originFlightCode,
  destinationFlightCode,
  departDate,
  returnDate,
  numAdults,
  numChildren,
  numInfants
) {
  // Format the dates in YYYYMMDD format
  const formattedDepartDate = new Date(departDate)
    .toISOString()
    .slice(0, 10)
    .replace(/-/g, "");
  const formattedReturnDate = returnDate
    ? new Date(returnDate).toISOString().slice(0, 10).replace(/-/g, "")
    : "";

  // Build the base URL
  let url = `https://www.skyscanner.net/transport/flights/${originFlightCode}/${destinationFlightCode}/${formattedDepartDate}/`;

  // Add return date if available
  if (formattedReturnDate) {
    url += `${formattedReturnDate}/`;
  }

  // Append query parameters for passengers
  url += `?adultsv2=${numAdults}&children=${numChildren}&infants=${numInfants}`;

  return url;
}

export async function getFlightCode(location) {
  const url = `https://sky-scanner3.p.rapidapi.com/flights/auto-complete?query=${encodeURIComponent(
    location
  )}`;

  const options = {
    method: "GET",
    headers: {
      "x-rapidapi-key": import.meta.env.VITE_RAPIDAPI_KEY,
      "x-rapidapi-host": "sky-scanner3.p.rapidapi.com",
    },
  };

  try {
    const response = await fetch(url, options);
    const result = await response.json();

    const flightCode = result.data[0].presentation.skyId;

    return flightCode;
  } catch (error) {
    console.error(error);
    return error;
  }
}

export async function fetchFlightData(formData) {
  const {
    origin,
    destination,
    departDate,
    returnDate,
    numAdults,
    numChildren,
    numInfants,
    originCode,
    destinationCode,
  } = formData;
  let apiUrl;
  let originFlightCode;
  let destinationFlightCode;

  if (originCode === undefined && destinationCode === undefined) {
    originFlightCode = await getFlightCode(origin);
    destinationFlightCode = await getFlightCode(destination);
    apiUrl = `https://sky-scanner3.p.rapidapi.com/flights/search-roundtrip?fromEntityId=${originFlightCode}&toEntityId=${destinationFlightCode}&departDate=${departDate}&returnDate=${returnDate}&adults=${numAdults}&children=${numChildren}&infants=${numInfants}&currency=EUR`;
  } else {
    apiUrl = `https://sky-scanner3.p.rapidapi.com/flights/search-roundtrip?fromEntityId=${originCode}&toEntityId=${destinationCode}&departDate=${departDate}&returnDate=${returnDate}&adults=${numAdults}&children=${numChildren}&infants=${numInfants}&currency=EUR`;
    originFlightCode = originCode;
    destinationFlightCode = destinationCode;
  }
  const options = {
    method: "GET",
    url: apiUrl,
    headers: {
      "x-rapidapi-key": import.meta.env.VITE_RAPIDAPI_KEY,
      "x-rapidapi-host": "sky-scanner3.p.rapidapi.com",
    },
  };

  try {
    const response = await axios.request(options);
    const apiResponse = filteredResponse(
      response.data.data,
      originFlightCode,
      destinationFlightCode,
      departDate,
      returnDate,
      numAdults,
      numChildren,
      numInfants
    );
    const newData = JSON.stringify(apiResponse, null, 2);
    return newData;
  } catch (error) {
    console.log(error);
    return { error: error };
  }
}

export const fetchPriceCalendar = async (formData) => {
  const { originCode, destinationCode, departMonth } = formData;
  const url = `https://sky-scanner3.p.rapidapi.com/flights/price-calendar-web?fromEntityId=${originCode}&toEntityId=${destinationCode}&yearMonth=${departMonth}&currency=EUR`;

  const options = {
    method: "GET",
    url: url,
    headers: {
      "x-rapidapi-key": import.meta.env.VITE_RAPIDAPI_KEY,
      "x-rapidapi-host": "sky-scanner3.p.rapidapi.com",
    },
  };

  try {
    const response = await axios.request(options);
    const result = filteredPriceCalendar(response.data);
    return JSON.stringify(result, null, 2);
  } catch (error) {
    return "{}";
  }
};

// New JSON structure
const filteredResponse = (
  response,
  originCode,
  destinationCode,
  departDate,
  returnDate,
  numAdults,
  numChildren,
  numInfants
) => {
  if (!response.itineraries) {
    return {};
  }
  return {
    searchUrl: generateSearchSkyscannerUrl(
      originCode,
      destinationCode,
      departDate,
      returnDate,
      numAdults,
      numChildren,
      numInfants
    ),
    results: response.itineraries.map((itinerary) => {
      const leg1 = itinerary.legs[0];
      const leg2 = itinerary.legs[1];
      return {
        id: itinerary.id,
        price: {
          raw: itinerary.price.raw,
          formatted: itinerary.price.formatted,
        },
        transportation: itinerary.legs.map((leg) => ({
          id: leg.id,
          origin: {
            id: leg.origin.id,
            name: leg.origin.name,
            displayCode: leg.origin.displayCode,
            country: leg.origin.country,
          },
          destination: {
            id: leg.destination.id,
            name: leg.destination.name,
            displayCode: leg.destination.displayCode,
            country: leg.destination.country,
          },
          durationInMinutes: leg.durationInMinutes,
          departure: leg.departure,
          arrival: leg.arrival,
          carriers: itinerary.legs[0].carriers.marketing.map((carrier) => ({
            logoUrl: carrier.logoUrl,
            name: carrier.name,
          })),
        })),

        url: generateSkyscannerUrl(
          itinerary.id,
          leg1,
          leg2,
          numAdults,
          numChildren,
          numInfants
        ),
      };
    }),
  };
};

const filteredPriceCalendar = (priceCalendar) => {
  if (!priceCalendar.data) {
    return { data: [] };
  }
  return {
    Outbound: priceCalendar.data.Outbound,
    Grid: priceCalendar.data.PriceGrids.Grid.map((row) =>
      row.map((cell) => {
        return {
          Price: cell.Direct?.Price || null,
        };
      })
    ),
  };
};
