import { GoogleGenerativeAI } from "@google/generative-ai";
import { addActivity } from "../controller/activity";
import Fuse from "fuse.js";
import { getPlace } from "../utils/placesUtils";

const apiKey = import.meta.env.VITE_GEMINI_API_KEY;
const genAI = new GoogleGenerativeAI(apiKey);

const model = genAI.getGenerativeModel({
  model: "gemini-1.5-flash",
  systemInstruction:
    "Act as a travel assistant. Your role is to plan itineararies for your client's trips. In order to do that they must answer a small questionaire so that you can understand their preferences.",
});

const generationConfig = {
  temperature: 0.75,
  maxOutputTokens: 8192,
};

export const generateItinerary = async (
  trip,
  preferences,
  attractions,
  weather
) => {
  const chatSession = model.startChat({
    generationConfig,
    history: [
      {
        role: "user",
        parts: [
          {
            text: `The questionnaire that the user answered is the following.
            \nTraveler Profile Questionnaire
            \n1. Personal Travel Style
            \nWhich destinations do you prefer?\n☐ Beach & Coastal\n☐ Mountains & Nature\n☐ Bustling Cities\n☐ Quiet Countryside
            \nWhich experiences excite you the most?\n☐ Popular tourist attractions\n☐ Hidden gems & off-the-beaten-path\n☐ A mix of both
            \n2. Pace and Activity Level\nWhat is your ideal travel pace?\n☐ Fast-paced (many activities per day)\n☐ Balanced (mix of activities and downtime)\n☐ Relaxed (ample time for rest and leisure)
            \nWhat types of activities do you enjoy? (Choose up to 3)\n☐ Adventure & outdoor sports\n☐ Cultural & historical experiences\n☐ Sightseeing & landmarks\n☐ Culinary & food tours\n☐ Relaxation & spa visits\n☐ Art & museum visits
            \nPhysical activity level:\n☐ Active (hiking, walking tours)\n☐ Moderate (some walking, light activities)\n☐ Low (minimal walking or exertion)
            \n3.Travel Comapnions\nWho will be joining you on this trip?\n☐ Solo traveler\n☐ Family (including kids)\n☐ Friends\n☐ Romantic partner
            \nAre there any special requirements for your companions?\n☐ Accessible activities\n☐ Child-friendly activities
            \n4.Budget\nWhat is your general budget per day?\n☐ Cheap\n☐ Mid-range\n☐ Luxury
            \n5. Additional Preferences\nWhat is your primary travel goal?\n☐ Adventure & thrill-seeking\n☐ Relaxation & unwinding\n☐ Cultural immersion\n☐ Personal growth & discovery
            \nAre there any travel aspects you'd prefer to avoid?\n☐ Crowded tourist spots\n☐ Extensive walking or hiking\n☐ Early morning activities\n☐ Lots of free time\n
            User's Answer: ${JSON.stringify(
              preferences
            )}. Remember user's preferences and wait for the next prompt`,
          },
        ],
      },
      {
        role: "model",
        parts: [
          {
            text: "Okay, I've received and saved the user's preferences. I'm ready for the next prompt, which I assume will be a request to create an itinerary based on this profile.\n",
          },
        ],
      },
    ],
  });

  const prompt = `Based on the provided information and query, please give me a detailed plan. 
Additionally, all details should align with common sense. Attraction visits are expected to be diverse.
Day Planning Requirements:
  - Include only attractions. For the moment do not suggest restaurants.
  - The number of attractions for each day should be based on user's preferences
  - Take under consideration the given weather conditions. For example if weather is rainy prefer indoor activities.
  - Avoid repeating attractions  from previous days.
  - Ensure activities fit within the user's budget
  - The type of activities that you suggest should be based on the selected user's preferences

  The output format is JSON. The output should be like: 
- "days": An array containing on entry for each day. Each day will contain: 
  - "date": The date of the day, 
  - "weather": The weather forcast, 
  - "activities": An array containing the activities of the day. This will include: 
    - "start_time": The suggested starting time of the activity in 24h format, 
    - "end_time": The suggested ending time of the activity in 24h format, 
    - "name": Only the name of the attraction place.  The name must not contain text in parenthesis. If the attraction is a street or district the name should be it and not contain words like Exploration or Walk.
    - "description": A description 
    - "notes": Notes for the activity

Given Information:
  - Weather: ${JSON.stringify(weather)}

Query: Plan a day in ${trip.destination} ${
    trip.num_adults ? "for " + trip.num_adults + " people" : ""
  } ${trip.num_children ? "and " + trip.num_children + " children" : ""} ${
    trip.num_infants ? "and " + trip.num_infants + " infants" : ""
  } ${
    trip.budget ? ". We have a " + trip.budget + " budget" : ""
  }. The trip will be from ${trip.depart_date} to ${trip.return_date}.`;
  console.log(prompt);

  const result = await chatSession.sendMessage(prompt);
  const response = result.response.text();
  const cleanedJsonString = response.replace(/^```json/, "").replace(/```/, ""); // Remove the closing ``
  const itinerary = JSON.parse(cleanedJsonString);

  const finalItinerary = await transformItinerary(
    itinerary.days,
    attractions,
    trip.destination
  );
  return finalItinerary;
};

async function transformItinerary(modelResponse, activities, destination) {
  const itinerary = [];

  const fuse = new Fuse(activities, {
    keys: ["name"],
    threshold: 0,
    ignoreLocation: true,
  });

  for (const [index, day] of modelResponse.entries()) {
    const dayNumber = index + 1;
    const dayActivities = day.activities; // Access activities directly

    for (const [index, activityItem] of dayActivities.entries()) {
      const activityNameClean = activityItem.name;
      const fuseSearch = fuse.search(activityNameClean);

      const matchedActivity = fuseSearch.length > 0 ? fuseSearch[0].item : null;

      if (!matchedActivity) {
        const place = await getPlace(activityItem.name);
        if (place) {
          const dbPlace = {
            name: place.places[0].displayName.text,
            description: place.places[0].editorialSummary?.text,
            location: destination,
            type: "Attraction",
            img: place.places[0].photos ? place.places[0].img : null,
            price_level: place.places[0].priceLevel,
            rating: place.places[0].rating,
            user_rating_count: place.places[0].userRatingCount,
            google_maps_uri: place.places[0].googleMapsUri,
            address: place.places[0].formattedAddress,
            geography: `POINT(${place.places[0].location.longitude} ${place.places[0].location.latitude})`,
          };

          const result = await addActivity(dbPlace);

          if (result.statusCode !== 201) {
            throw {
              statusCode: result.statusCode,
              error: result.error,
            };
          }
          itinerary.push({
            day_number: dayNumber, // Use date as day number
            activity_id: result.data.id, // Correctly get id from matched activity
            position: index + 1,
            start_time: activityItem.start_time,
            end_time: activityItem.end_time,
            description: activityItem.description || "", // Use matched description, fall back to generated description
            notes: activityItem.notes || "",
          });
        }
      } else {
        itinerary.push({
          day_number: dayNumber, // Use date as day number
          activity_id: matchedActivity.id, // Correctly get id from matched activity
          position: index + 1,
          start_time: activityItem.start_time,
          end_time: activityItem.end_time,
          description: matchedActivity.description || activityItem.description, // Use matched description, fall back to generated description
          notes: activityItem.notes || "",
        });
      }
    }
  }
  return itinerary;
}
