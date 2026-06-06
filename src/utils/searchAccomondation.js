import axios from "axios";

const response = {
  results: [
    {
      id: "1194128781936023200",
      url: "https://www.airbnb.com/rooms/1194128781936023200",
      deeplink:
        "https://www.airbnb.gr/rooms/918581871737450622?check_in=2024-10-01&check_out=2024-10-04&adults=2&children=0&infants=0&pets=0",
      position: 1,
      name: "Bedroom - Paris",
      bathrooms: 1.5,
      bedrooms: 1,
      beds: 1,
      city: "Paris",
      images: [
        "https://a0.muscache.com/im/pictures/hosting/Hosting-1194128781936023200/original/9110fd39-e0a6-4b1a-b2e0-b7dc4a591338.jpeg?im_w=720",
        "https://a0.muscache.com/im/pictures/hosting/Hosting-1194128781936023200/original/8b78d33b-b070-483e-b0b6-b660503ddbda.jpeg?im_w=720",
        "https://a0.muscache.com/im/pictures/hosting/Hosting-1194128781936023200/original/ebeafb7b-618f-473a-a1fa-7cda9e2b8f2c.jpeg?im_w=720",
        "https://a0.muscache.com/im/pictures/hosting/Hosting-1194128781936023200/original/a607a36b-3d6c-48e8-a8cd-ca3d81222e8b.jpeg?im_w=720",
        "https://a0.muscache.com/im/pictures/hosting/Hosting-1194128781936023200/original/228ee357-d16c-4204-8de8-5aa6741b69e0.jpeg?im_w=720",
        "https://a0.muscache.com/im/pictures/hosting/Hosting-1194128781936023200/original/9854d878-fd34-4ef7-ae61-b0b8eeb59680.jpeg?im_w=720",
        "https://a0.muscache.com/im/pictures/hosting/Hosting-1194128781936023200/original/e5f9cce5-0c32-4998-a093-39a82730c4af.jpeg?im_w=720",
        "https://a0.muscache.com/im/pictures/hosting/Hosting-1194128781936023200/original/af379b5e-5f8b-4e1e-aedc-dd25e5d7090e.jpeg?im_w=720",
      ],
      hostThumbnail:
        "https://a0.muscache.com/im/pictures/user/User-495182312/original/f72ecf04-9d51-4084-9640-da386041f26b.jpeg?aki_policy=profile_x_medium",
      isSuperhost: false,
      rareFind: false,
      lat: 48.82655739894823,
      lng: 2.3385691120685834,
      persons: 2,
      reviewsCount: 13,
      rating: 4.77,
      type: "Private room in bed and breakfast",
      userId: 495182312,
      address: "Paris, Île-de-France, France",
      amenityIds: [33, 35, 4, 36, 45],
      previewAmenities: ["Wifi"],
      cancelPolicy: "CANCEL_STRICT_14_WITH_GRACE_PERIOD",
      price: {
        rate: 60,
        currency: "EUR",
        total: 60,
      },
    },
    {
      id: "1194128781936023201",
      url: "https://www.airbnb.com/rooms/1194128781936023201",
      deeplink:
        "https://www.airbnb.com/rooms/1194128781936023201?check_in=2025-01-12&check_out=2025-01-13&adults=1&children=0&infants=0&pets=0",
      name: "Cozy Studio - Rome",
      bathrooms: 1,
      bedrooms: 1,
      beds: 1,
      city: "Rome",
      images: [
        "https://a0.muscache.com/im/pictures/hosting/Hosting-1194128781936023200/original/ebeafb7b-618f-473a-a1fa-7cda9e2b8f2c.jpeg?im_w=720",
        "https://a0.muscache.com/im/pictures/hosting/Hosting-1194128781936023200/original/a607a36b-3d6c-48e8-a8cd-ca3d81222e8b.jpeg?im_w=720",
        "https://a0.muscache.com/im/pictures/hosting/Hosting-1194128781936023200/original/228ee357-d16c-4204-8de8-5aa6741b69e0.jpeg?im_w=720",
        "https://a0.muscache.com/im/pictures/hosting/Hosting-1194128781936023200/original/9110fd39-e0a6-4b1a-b2e0-b7dc4a591338.jpeg?im_w=720",
        "https://a0.muscache.com/im/pictures/hosting/Hosting-1194128781936023200/original/8b78d33b-b070-483e-b0b6-b660503ddbda.jpeg?im_w=720",
        "https://a0.muscache.com/im/pictures/hosting/Hosting-1194128781936023200/original/9854d878-fd34-4ef7-ae61-b0b8eeb59680.jpeg?im_w=720",
        "https://a0.muscache.com/im/pictures/hosting/Hosting-1194128781936023200/original/e5f9cce5-0c32-4998-a093-39a82730c4af.jpeg?im_w=720",
        "https://a0.muscache.com/im/pictures/hosting/Hosting-1194128781936023200/original/af379b5e-5f8b-4e1e-aedc-dd25e5d7090e.jpeg?im_w=720",
      ],
      rating: 4.9,
      reviewsCount: 25,
      type: "Entire apartment",
      address: "Rome, Lazio, Italy",
      price: {
        rate: 80,
        currency: "EUR",
        total: 80,
      },
    },
    {
      id: "1194128781936023202",
      url: "https://www.airbnb.com/rooms/1194128781936023202",
      deeplink:
        "https://www.airbnb.com/rooms/1194128781936023202?check_in=2025-01-12&check_out=2025-01-13&adults=1&children=0&infants=0&pets=0",
      name: "Charming Loft - Barcelona",
      bathrooms: 1,
      bedrooms: 1,
      beds: 2,
      city: "Barcelona",
      images: [
        "https://a0.muscache.com/im/pictures/hosting/Hosting-1194128781936023200/original/9854d878-fd34-4ef7-ae61-b0b8eeb59680.jpeg?im_w=720",
        "https://a0.muscache.com/im/pictures/hosting/Hosting-1194128781936023200/original/e5f9cce5-0c32-4998-a093-39a82730c4af.jpeg?im_w=720",
        "https://a0.muscache.com/im/pictures/hosting/Hosting-1194128781936023200/original/af379b5e-5f8b-4e1e-aedc-dd25e5d7090e.jpeg?im_w=720",
        "https://a0.muscache.com/im/pictures/hosting/Hosting-1194128781936023200/original/9110fd39-e0a6-4b1a-b2e0-b7dc4a591338.jpeg?im_w=720",
        "https://a0.muscache.com/im/pictures/hosting/Hosting-1194128781936023200/original/8b78d33b-b070-483e-b0b6-b660503ddbda.jpeg?im_w=720",
        "https://a0.muscache.com/im/pictures/hosting/Hosting-1194128781936023200/original/ebeafb7b-618f-473a-a1fa-7cda9e2b8f2c.jpeg?im_w=720",
        "https://a0.muscache.com/im/pictures/hosting/Hosting-1194128781936023200/original/a607a36b-3d6c-48e8-a8cd-ca3d81222e8b.jpeg?im_w=720",
        "https://a0.muscache.com/im/pictures/hosting/Hosting-1194128781936023200/original/228ee357-d16c-4204-8de8-5aa6741b69e0.jpeg?im_w=720",
      ],
      rating: 4.8,
      reviewsCount: 45,
      type: "Entire loft",
      address: "Barcelona, Catalonia, Spain",
      price: {
        rate: 90,
        currency: "EUR",
        total: 90,
      },
    },
    {
      id: "1194128781936023203",
      url: "https://www.airbnb.com/rooms/1194128781936023203",
      deeplink:
        "https://www.airbnb.com/rooms/1194128781936023203?check_in=2025-01-12&check_out=2025-01-13&adults=1&children=0&infants=0&pets=0",
      name: "Modern Flat - Berlin",
      bathrooms: 1,
      bedrooms: 2,
      beds: 3,
      city: "Berlin",
      images: [
        "https://a0.muscache.com/im/pictures/hosting/Hosting-1194128781936023200/original/228ee357-d16c-4204-8de8-5aa6741b69e0.jpeg?im_w=720",
        "https://a0.muscache.com/im/pictures/hosting/Hosting-1194128781936023200/original/9854d878-fd34-4ef7-ae61-b0b8eeb59680.jpeg?im_w=720",
        "https://a0.muscache.com/im/pictures/hosting/Hosting-1194128781936023200/original/e5f9cce5-0c32-4998-a093-39a82730c4af.jpeg?im_w=720",
        "https://a0.muscache.com/im/pictures/hosting/Hosting-1194128781936023200/original/9110fd39-e0a6-4b1a-b2e0-b7dc4a591338.jpeg?im_w=720",
        "https://a0.muscache.com/im/pictures/hosting/Hosting-1194128781936023200/original/8b78d33b-b070-483e-b0b6-b660503ddbda.jpeg?im_w=720",
        "https://a0.muscache.com/im/pictures/hosting/Hosting-1194128781936023200/original/ebeafb7b-618f-473a-a1fa-7cda9e2b8f2c.jpeg?im_w=720",
        "https://a0.muscache.com/im/pictures/hosting/Hosting-1194128781936023200/original/a607a36b-3d6c-48e8-a8cd-ca3d81222e8b.jpeg?im_w=720",
        "https://a0.muscache.com/im/pictures/hosting/Hosting-1194128781936023200/original/af379b5e-5f8b-4e1e-aedc-dd25e5d7090e.jpeg?im_w=720",
      ],
      rating: 4.7,
      reviewsCount: 32,
      type: "Entire condominium",
      address: "Berlin, Germany",
      price: {
        rate: 100,
        currency: "EUR",
        total: 100,
      },
    },
  ],
};

const generateAirbnbSearchUrl = ({
  location,
  departDate,
  returnDate,
  numAdults,
  numChildren = 0,
  numInfants = 0,
}) => {
  const baseUrl = "https://www.airbnb.com/s/";

  // Format the dates in YYYY-MM-DD format
  const formattedCheckin = new Date(departDate).toISOString().split("T")[0];
  const formattedCheckout = new Date(returnDate).toISOString().split("T")[0];

  // Generate the Airbnb search URL
  const airbnbUrl = `${baseUrl}${location}/homes?checkin=${formattedCheckin}&checkout=${formattedCheckout}&adults=${numAdults}&children=${numChildren}&infants=${numInfants}`;

  return airbnbUrl;
};

const filteredResponse = (
  response,
  location,
  departDate,
  returnDate,
  numAdults,
  numChildren,
  numInfants
) => {
  return {
    searchUrl: generateAirbnbSearchUrl({
      location,
      departDate,
      returnDate,
      numAdults,
      numChildren,
      numInfants,
    }),
    results: response.results.map((listing) => {
      return {
        url: listing.deeplink,
        name: listing.name,
        bedrooms: listing.bedrooms,
        images: listing.images.slice(0, 4), // Take the first 4 images
        rating: listing.rating,
        reviewsCount: listing.reviewsCount,
        type: listing.type,
        address: listing.address,
        price: listing.price.total,
      };
    }),
  };
};

export const getAirbnbListings = async (formData) => {
  const {
    destination,
    departDate,
    returnDate,
    numAdults,
    numChildren,
    numInfants,
  } = formData;
  const url = `https://airbnb13.p.rapidapi.com/search-location?location=${destination}&checkin=${departDate}&checkout=${returnDate}&adults=${numAdults}&children=${numChildren}&infants=${numInfants}&pets=0&page=1&currency=EUR`;

  const options = {
    method: "GET",
    url: url,
    headers: {
      "x-rapidapi-key": import.meta.env.VITE_RAPIDAPI_KEY,
      "x-rapidapi-host": "airbnb13.p.rapidapi.com",
    },
  };

  try {
    const response = await axios.request(options);

    const result = filteredResponse(
      response.data,
      destination,
      departDate,
      returnDate,
      numAdults,
      numChildren,
      numInfants
    );
    return JSON.stringify(result, null, 2);
  } catch (error) {
    return error;
  }
};
