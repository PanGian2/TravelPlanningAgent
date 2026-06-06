import {
  AdvancedMarker,
  APIProvider,
  InfoWindow,
  Map,
  Pin,
  useMap,
} from "@vis.gl/react-google-maps";
import { createRef, Fragment, useCallback, useRef, useState } from "react";
import Star from "../../../assets/star.svg?react";

const PoiMarkers = ({ pois }) => {
  const map = useMap();
  const markerRefs = useRef({}); // Store refs for each marker
  const [infoWindowShown, setInfoWindowShown] = useState({});

  const handleClick = useCallback(
    (poi, ev) => {
      if (!map || !ev.latLng) return;
      setInfoWindowShown((prevShown) => {
        const newShown = {};
        for (const key in prevShown) {
          if (prevShown[key]) {
            newShown[key] = false;
          }
        }
        // Set the state for the clicked POI to true (open it).
        newShown[poi?.itinerary_id] = !prevShown[poi?.itinerary_id];
        return newShown;
      });
      map.panTo(ev.latLng);
    },
    [map]
  );

  // if the maps api closes the infowindow, we have to synchronize our state
  const handleClose = useCallback((poi) => {
    setInfoWindowShown((prevShown) => ({
      ...prevShown,
      [poi.itinerary_id]: false,
    }));
  }, []);

  return (
    <>
      {pois.map((poi) => {
        const markerRef = (markerRefs.current[poi?.itinerary_id] =
          markerRefs.current[poi?.itinerary_id] || createRef());
        return (
          <Fragment key={poi?.itinerary_id}>
            <AdvancedMarker
              position={{ lat: poi?.activity.lat, lng: poi?.activity.lng }}
              ref={markerRef}
              clickable={true}
              onClick={(ev) => handleClick(poi, ev)}
            >
              <Pin
                background={"#000"}
                glyphColor={"#FFF"}
                borderColor={"#FFF"}
                scale={1.2}
              />
            </AdvancedMarker>

            {infoWindowShown[poi?.itinerary_id] && (
              <InfoWindow
                anchor={markerRef.current}
                onClose={() => handleClose(poi)}
              >
                <div>
                  <h4>{poi?.activity.name}</h4>
                  <p>{poi?.activity.description}</p>
                  <p className="rounded-5 bg-dark text-white p-2 d-inline-block">
                    {poi?.activity.type}
                  </p>
                  <p>
                    <a
                      href={poi?.activity.google_maps_uri}
                      target="_blank"
                      className="text-dark d-flex align-items-center link-underline link-dark link-underline-opacity-0 link-underline-opacity-100-hover"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="16"
                        height="16"
                        fill="currentColor"
                        className="bi bi-geo-alt-fill me-1 d-none d-sm-block"
                        viewBox="0 0 16 16"
                      >
                        <path d="M8 16s6-5.686 6-10A6 6 0 0 0 2 6c0 4.314 6 10 6 10m0-7a3 3 0 1 1 0-6 3 3 0 0 1 0 6" />
                      </svg>
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="24"
                        height="24"
                        fill="currentColor"
                        className="bi bi-geo-alt-fill me-1 d-block d-sm-none" // Show on small screens and hide on medium screens and up
                        viewBox="0 0 16 16"
                      >
                        <path d="M8 16s6-5.686 6-10A6 6 0 0 0 2 6c0 4.314 6 10 6 10m0-7a3 3 0 1 1 0-6 3 3 0 0 1 0 6" />
                      </svg>
                      <span>{poi?.activity.address}</span>
                    </a>
                  </p>
                  {poi?.activity.rating && (
                    <div className="d-flex align-items-center mt-1">
                      <Star />{" "}
                      <p className="ps-1 text-muted">
                        <span style={{ color: "goldenrod" }}>
                          {poi?.activity.rating}
                        </span>{" "}
                        ({poi?.activity.user_rating_count})
                      </p>
                    </div>
                  )}
                </div>
              </InfoWindow>
            )}
          </Fragment>
        );
      })}
    </>
  );
};

export default function ItineraryMap({ locations }) {
  const apiKey = import.meta.env.VITE_GOOGLE_PLACES_API_KEY;

  if (locations.length === 0) {
    return (
      <div className="mt-3 fs-6">
        <p>Start adding activities to your trip and see them on the map!</p>
      </div>
    );
  }
  return (
    <div className="mt-3">
      <APIProvider apiKey={apiKey} language="en">
        <Map
          defaultZoom={14}
          mapId="c4273edbf21080eb"
          defaultCenter={{
            lat: locations[0]?.activity.lat,
            lng: locations[0]?.activity.lng,
          }}
          style={{ width: "100%", height: "550px" }}
        >
          <PoiMarkers pois={locations} />
        </Map>
      </APIProvider>
    </div>
  );
}
