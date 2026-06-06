import { addActivity } from "../controller/activity";
import { updateTrip } from "../controller/trip";

const apiKey = import.meta.env.VITE_GOOGLE_PLACES_API_KEY;

const priceLevelEncoding = {
  PRICE_LEVEL_FREE: 0,
  PRICE_LEVEL_INEXPENSIVE: 1,
  PRICE_LEVEL_MODERATE: 2,
  PRICE_LEVEL_EXPENSIVE: 3,
  PRICE_LEVEL_VERY_EXPENSIVE: 4,
};

export const getPlacesNearMe = async (location, type, budget) => {
  console.log(location);

  const url = `https://places.googleapis.com/v1/places:searchNearby?fields=`;
  const requestBody = {
    includedTypes: [type.toLowerCase()],
    languageCode: "en",
    maxResultCount: 5,
    locationRestriction: {
      circle: {
        center: {
          latitude: location.latitude,
          longitude: location.longitude,
        },
        radius: 500,
      },
    },
  };

  try {
    const response = await fetch(url, {
      method: "POST",
      headers: {
        "X-Goog-Api-Key": apiKey,
        Accept: "application/json",
        "Content-Type": "application/json",
        "X-Goog-FieldMask":
          "places.displayName,places.googleMapsUri,places.formattedAddress,places.rating,places.priceLevel,places.userRatingCount,places.photos",
      },
      body: JSON.stringify(requestBody),
    });

    if (!response.ok) {
      console.log(await response.text());

      throw new Error(`HTTP error! Status: ${response.status}`);
    }

    const data = await response.json();
    console.log(data);

    if (!data.places) {
      return "Sorry, I couldn't find any places near you.";
    }

    const suggestedPlaces = [];

    for (let i = 0; i < data.places.length; i++) {
      const place = data.places[i];
      const priceLevel = priceLevelEncoding[place.priceLevel];
      let keepPlace = false;
      if (budget === "Cheap") {
        keepPlace = priceLevel <= 2;
      } else if (budget === "Mid-Range") {
        keepPlace = priceLevel <= 3;
      } else {
        keepPlace = true;
      }
      if (!keepPlace) {
        continue;
      }
      if (place.photos) {
        const imageUrl = await getPhotos(place.photos[0].name);
        place.img = imageUrl;
      }
      suggestedPlaces.push({
        name: place.displayName.text,
        img: place.photos ? place.img : null,
        price_level: priceLevel,
        rating: place.rating,
        user_rating_count: place.userRatingCount,
        google_maps_uri: place.googleMapsUri,
        address: place.formattedAddress,
      });
    }
    return suggestedPlaces;
  } catch (error) {
    console.log(error);
    return "Sorry, I couldn't find any places near you.";
  }
};

export const suggestRestaurant = async (lat, lng, location, budget) => {
  const url = `https://places.googleapis.com/v1/places:searchNearby?fields=`;
  const requestBody = {
    includedTypes: ["restaurant"],
    excludedTypes: ["hotel"],
    languageCode: "en",
    maxResultCount: 5,
    locationRestriction: {
      circle: {
        center: {
          latitude: lat,
          longitude: lng,
        },
        radius: 500,
      },
    },
  };

  try {
    const response = await fetch(url, {
      method: "POST",
      headers: {
        "X-Goog-Api-Key": apiKey,
        Accept: "application/json",
        "Content-Type": "application/json",
        "X-Goog-FieldMask":
          "places.displayName,places.googleMapsUri,places.formattedAddress,places.location,places.rating,places.priceLevel,places.userRatingCount,places.photos,places.editorialSummary",
      },
      body: JSON.stringify(requestBody),
    });

    if (!response.ok) {
      console.log(await response.text());

      throw new Error(`HTTP error! Status: ${response.status}`);
    }

    const data = await response.json();
    const suggestedRestaurants = [];

    for (let i = 0; i < data.places.length; i++) {
      const restaurant = data.places[i];
      const priceLevel = priceLevelEncoding[restaurant.priceLevel];
      let keepRestaurant = false;
      if (budget === "Cheap") {
        keepRestaurant = priceLevel <= 2;
      } else if (budget === "Mid-Range") {
        keepRestaurant = priceLevel <= 3;
      } else {
        keepRestaurant = true;
      }
      if (!keepRestaurant) {
        continue;
      }
      if (restaurant.photos) {
        const imageUrl = await getPhotos(restaurant.photos[0].name);
        restaurant.img = imageUrl;
      }
      suggestedRestaurants.push({
        name: restaurant.displayName.text,
        description: restaurant.editorialSummary?.text,
        location: location,
        type: "Restaurant",
        img: restaurant.photos ? restaurant.img : null,
        price_level: restaurant.priceLevel,
        rating: restaurant.rating,
        user_rating_count: restaurant.userRatingCount,
        google_maps_uri: restaurant.googleMapsUri,
        address: restaurant.formattedAddress,
        geography: `POINT(${restaurant.location.longitude} ${restaurant.location.latitude})`,
        lat: restaurant.location.latitude,
        lng: restaurant.location.longitude,
      });
    }
    return suggestedRestaurants;
  } catch (error) {
    console.log(error);
    return error;
  }
};

export const suggestCafe = async (lat, lng, location, budget) => {
  const url = `https://places.googleapis.com/v1/places:searchNearby?fields=`;
  const requestBody = {
    includedTypes: ["cafe"],
    languageCode: "en",
    maxResultCount: 5,
    locationRestriction: {
      circle: {
        center: {
          latitude: lat,
          longitude: lng,
        },
        radius: 500,
      },
    },
  };

  try {
    const response = await fetch(url, {
      method: "POST",
      headers: {
        "X-Goog-Api-Key": apiKey,
        Accept: "application/json",
        "Content-Type": "application/json",
        "X-Goog-FieldMask":
          "places.displayName,places.googleMapsUri,places.formattedAddress,places.location,places.rating,places.priceLevel,places.userRatingCount,places.photos,places.editorialSummary",
      },
      body: JSON.stringify(requestBody),
    });

    if (!response.ok) {
      console.log(await response.text());

      throw new Error(`HTTP error! Status: ${response.status}`);
    }

    const data = await response.json();
    const suggestedCafes = [];

    for (let i = 0; i < data.places.length; i++) {
      const cafe = data.places[i];
      const priceLevel = priceLevelEncoding[cafe.priceLevel];
      let keepCafe = false;
      if (budget === "Cheap") {
        keepCafe = priceLevel <= 2;
      } else if (budget === "Mid-Range") {
        keepCafe = priceLevel <= 3;
      } else {
        keepCafe = true;
      }
      if (!keepCafe) {
        continue;
      }
      if (cafe.photos) {
        const imageUrl = await getPhotos(cafe.photos[0].name);
        cafe.img = imageUrl;
      }
      suggestedCafes.push({
        name: cafe.displayName.text,
        description: cafe.editorialSummary?.text,
        location: location,
        type: "Cafe",
        img: cafe.photos ? cafe.img : null,
        price_level: cafe.priceLevel,
        rating: cafe.rating,
        user_rating_count: cafe.userRatingCount,
        google_maps_uri: cafe.googleMapsUri,
        address: cafe.formattedAddress,
        geography: `POINT(${cafe.location.longitude} ${cafe.location.latitude})`,
        lat: cafe.location.latitude,
        lng: cafe.location.longitude,
      });
    }
    return suggestedCafes;
  } catch (error) {
    console.log(error);
    return error;
  }
};

async function getPopularRestaurants(location) {
  const url = "https://places.googleapis.com/v1/places:searchText?fields=";

  const requestBody = {
    textQuery: "Popular restaurants in " + location,
    minRating: 4.0,
    maxResultCount: 5,
    languageCode: "en",
  };

  try {
    const response = await fetch(url, {
      method: "POST",
      headers: {
        "X-Goog-Api-Key": apiKey,
        Accept: "application/json",
        "Content-Type": "application/json",
        "X-Goog-FieldMask":
          "places.id,places.displayName,places.googleMapsUri,places.formattedAddress,places.location,places.rating,places.priceLevel,places.userRatingCount,places.photos,places.editorialSummary",
      },
      body: JSON.stringify(requestBody),
    });

    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }

    const data = await response.json();
    for (let i = 0; i < data.places.length; i++) {
      const place = data.places[i];
      if (place.photos) {
        const imageUrl = await getPhotos(place.photos[2].name);
        data.places[i].img = imageUrl;
      }
    }
    return data;
  } catch (error) {
    return error;
  }
}

export const getPhotos = async (name) => {
  const url = `https://places.googleapis.com/v1/${name}/media?key=${apiKey}&maxWidthPx=1000&maxHeightPx=1000`;

  try {
    const response = await fetch(url, { method: "GET" });
    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }
    return response.url;
  } catch (error) {
    return error;
  }
};

export const generateActivities = async (location, tripId) => {
  try {
    const promises = [
      getPopularAttractions(location),
      getPopularCaffes(location),
      getPopularRestaurants(location),
    ];
    const [attractions, cafes, restaurants] = await Promise.all(promises);
    const destination_img = attractions.places[0].photos
      ? attractions.places[0].img
      : "https://img.freepik.com/premium-photo/full-shot-travel-concept-with-landmarks_1174912-5236.jpg?semt=ais_hybrid";

    const activities = [];
    if (restaurants) {
      restaurants.places.forEach((restaurant) => {
        activities.push({
          name: restaurant.displayName.text,
          description: restaurant.editorialSummary?.text,
          location: location,
          type: "Restaurant",
          img: restaurant.photos ? restaurant.img : null,
          price_level: restaurant.priceLevel,
          rating: restaurant.rating,
          user_rating_count: restaurant.userRatingCount,
          google_maps_uri: restaurant.googleMapsUri,
          address: restaurant.formattedAddress,
          geography: `POINT(${restaurant.location.longitude} ${restaurant.location.latitude})`,
        });
      });
    }
    if (attractions) {
      attractions.places.forEach((attraction) => {
        activities.push({
          name: attraction.displayName.text,
          description: attraction.editorialSummary?.text,
          location: location,
          type: "Attraction",
          img: attraction.photos ? attraction.img : null,
          price_level: attraction.priceLevel,
          rating: attraction.rating,
          user_rating_count: attraction.userRatingCount,
          google_maps_uri: attraction.googleMapsUri,
          address: attraction.formattedAddress,
          geography: `POINT(${attraction.location.longitude} ${attraction.location.latitude})`,
        });
      });
    }
    if (cafes) {
      cafes.places.forEach((cafe) => {
        activities.push({
          name: cafe.displayName.text,
          description: cafe.editorialSummary?.text,
          location: location,
          type: "Cafe",
          img: cafe.photos ? cafe.img : null,
          price_level: cafe.priceLevel,
          rating: cafe.rating,
          user_rating_count: cafe.userRatingCount,
          google_maps_uri: cafe.googleMapsUri,
          address: cafe.formattedAddress,
          geography: `POINT(${cafe.location.longitude} ${cafe.location.latitude})`,
        });
      });
    }

    if (activities.length > 0) {
      const res = await updateTrip(
        { destination_img: destination_img },
        tripId
      );
      if (res.statusCode !== 204) {
        console.log(res);

        throw {
          statusCode: res.statusCode,
          error: res.error,
        };
      }

      const result = await addActivity(activities);
      console.log(result);

      if (result.statusCode !== 201) {
        throw {
          statusCode: result.statusCode,
          error: result.error,
        };
      }
    }
    return { activities, statusCode: 201 };
  } catch (error) {
    console.error(error);

    return {
      statusCode: error.statusCode,
      error: error.error,
    };
  }
};

const getPopularAttractions = async (location) => {
  const url = "https://places.googleapis.com/v1/places:searchText?fields=";

  const requestBody = {
    textQuery: "Popular attractions in " + location,
    minRating: 4.0,
    maxResultCount: 10,
    languageCode: "en",
  };

  try {
    const response = await fetch(url, {
      method: "POST",
      headers: {
        "X-Goog-Api-Key": apiKey,
        Accept: "application/json",
        "Content-Type": "application/json",
        "X-Goog-FieldMask":
          "places.id,places.displayName,places.googleMapsUri,places.formattedAddress,places.location,places.rating,places.priceLevel,places.userRatingCount,places.photos,places.editorialSummary",
      },
      body: JSON.stringify(requestBody),
    });

    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }

    const data = await response.json();
    for (let i = 0; i < data.places.length; i++) {
      const place = data.places[i];
      if (place.photos) {
        const imageUrl = await getPhotos(place.photos[2].name);
        data.places[i].img = imageUrl;
      }
    }
    return data;
  } catch (error) {
    return error;
  }
};

const getPopularCaffes = async (location) => {
  const url = "https://places.googleapis.com/v1/places:searchText?fields=";

  const requestBody = {
    textQuery: "Popular Coffee Shops in " + location,
    minRating: 4.0,
    maxResultCount: 3,
    languageCode: "en",
  };

  try {
    const response = await fetch(url, {
      method: "POST",
      headers: {
        "X-Goog-Api-Key": apiKey,
        Accept: "application/json",
        "Content-Type": "application/json",
        "X-Goog-FieldMask":
          "places.id,places.displayName,places.googleMapsUri,places.formattedAddress,places.location,places.rating,places.priceLevel,places.userRatingCount,places.photos,places.editorialSummary",
      },
      body: JSON.stringify(requestBody),
    });

    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }

    const data = await response.json();
    for (let i = 0; i < data.places.length; i++) {
      const place = data.places[i];
      if (place.photos) {
        const imageUrl = await getPhotos(place.photos[2].name);
        data.places[i].img = imageUrl;
      }
    }
    return data;
  } catch (error) {
    return error;
  }
};

export async function getPlace(place) {
  const placesApiKey = import.meta.env.VITE_GOOGLE_PLACES_API_KEY;
  const url = "https://places.googleapis.com/v1/places:searchText?fields=";

  const requestBody = {
    textQuery: place,
    maxResultCount: 1,
    languageCode: "en",
  };

  try {
    const response = await fetch(url, {
      method: "POST",
      headers: {
        "X-Goog-Api-Key": placesApiKey,
        Accept: "application/json",
        "Content-Type": "application/json",
        "X-Goog-FieldMask":
          "places.displayName,places.googleMapsUri,places.formattedAddress,places.location,places.rating,places.priceLevel,places.userRatingCount,places.photos,places.editorialSummary",
      },
      body: JSON.stringify(requestBody),
    });

    if (!response.ok) {
      console.log((await response.text()).toString());

      throw new Error(`HTTP error! Status: ${response.text()}`);
    }

    const data = await response.json();
    for (let i = 0; i < data.places.length; i++) {
      const place = data.places[i];
      if (place.photos) {
        const imageUrl = await getPhotos(place.photos[2].name);
        data.places[i].img = imageUrl;
      }
    }
    return data;
  } catch (error) {
    return error;
  }
}
