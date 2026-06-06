import { useEffect, useState } from "react";
import { Form, InputGroup, ListGroup } from "react-bootstrap";
import { addActivity } from "../controller/activity";
import Fuse from "fuse.js";
import { getPhotos } from "../utils/placesUtils";

export default function PlacesAutocomplete({
  latitude,
  longitude,
  location,
  type,
  activities,
  handleAddActivity,
}) {
  const [inputValue, setInputValue] = useState("");
  const [suggestions, setSuggestions] = useState();
  const [sessionToken, setSessionToken] = useState(null);

  // Initial Google Maps setup
  useEffect(() => {
    if (!window.google) {
      return;
    }
    // Initialize session token on component mount
    const token = new google.maps.places.AutocompleteSessionToken();
    setSessionToken(token);
  }, []);

  // Refresh the session token
  const refreshToken = () => {
    const newToken = new google.maps.places.AutocompleteSessionToken();
    setSessionToken(newToken);
  };

  const handleInputChange = async (e) => {
    const input = e.target.value;
    setInputValue(input);

    if (input === "") {
      setSuggestions([]);
      return;
    }

    const circle = new google.maps.Circle({
      center: { lat: latitude, lng: longitude },
      radius: 10000,
    });

    const request = {
      input: input,
      locationBias: circle,
      language: "en-US",
      sessionToken: sessionToken,
    };

    // Call your autocomplete API here (using axios, fetch, or google.maps API directly)
    try {
      // Replace this with the actual API call to fetch suggestions
      const { suggestions } =
        await google.maps.places.AutocompleteSuggestion.fetchAutocompleteSuggestions(
          request
        );

      setSuggestions(suggestions);
    } catch (error) {
      console.error("Error fetching suggestions:", error);
    }
  };

  const handleSuggestionClick = async (placePrediction) => {
    const fuse = new Fuse(activities, {
      keys: ["name"],
      threshold: 0.2,
      ignoreLocation: true,
    });
    const fuseSearch = fuse.search(placePrediction.mainText.text);

    const matchedActivity = fuseSearch.length > 0 ? fuseSearch[0].item : null;
    // Fetch place details (formattedAddress, displayName)
    if (matchedActivity) {
      handleAddActivity(matchedActivity);
      setInputValue("");
      setSuggestions();
      refreshToken();
      return;
    }
    const place = placePrediction.toPlace();

    // Fetch place details (formattedAddress, displayName)
    try {
      await place.fetchFields({
        fields: [
          "displayName",
          "googleMapsURI",
          "formattedAddress",
          "location",
          "rating",
          "priceLevel",
          "userRatingCount",
          "photos",
          "editorialSummary",
          "primaryType",
        ],
      });

      const imageUrl = await getPhotos(place.photos[0].name);
      place.img = imageUrl;

      const activity = {
        name: place.displayName,
        description: place.editorialSummary,
        location: location,
        type: type,
        img: place.photos ? place.img : null,
        price_level: place.priceLevel
          ? "PRICE_LEVEL_" + place.priceLevel
          : null,
        rating: place.rating,
        user_rating_count: place.userRatingCount,
        google_maps_uri: place.googleMapsURI,
        address: place.formattedAddress,
        geography: `POINT(${place.location.lng()} ${place.location.lat()})`,
      };

      const result = await addActivity(activity);
      if (result.statusCode !== 201) {
        return result;
      }
      result.data.lat = place.location.lat();
      result.data.lng = place.location.lng();
      handleAddActivity(result.data);

      // Clear suggestions and refresh token after selection
      setInputValue("");
      setSuggestions();
      refreshToken();
    } catch (error) {
      console.error("Error fetching place details:", error);
    }
  };

  return (
    <div className="mt-4">
      <InputGroup>
        <InputGroup.Text id="basic-addon1">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="16"
            height="16"
            fill="currentColor"
            className="bi bi-geo-alt-fill"
            viewBox="0 0 16 16"
          >
            <path d="M8 16s6-5.686 6-10A6 6 0 0 0 2 6c0 4.314 6 10 6 10m0-7a3 3 0 1 1 0-6 3 3 0 0 1 0 6" />
          </svg>
        </InputGroup.Text>

        <Form.Control
          placeholder="Add a place"
          value={inputValue}
          onChange={handleInputChange}
        />
      </InputGroup>
      {suggestions && (
        <ListGroup
          className="w-100"
          style={{
            maxHeight: "200px",
            overflowY: "auto",
            zIndex: 1000,
            width: "max-content",
          }}
        >
          {suggestions.map((suggestion, index) => (
            <ListGroup.Item
              key={index}
              action
              onClick={() => handleSuggestionClick(suggestion.placePrediction)}
            >
              {suggestion.placePrediction.text.text}
            </ListGroup.Item>
          ))}
        </ListGroup>
      )}
    </div>
  );
}
