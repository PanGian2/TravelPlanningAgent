import {
  GoogleGenerativeAI,
  HarmBlockThreshold,
  HarmCategory,
  DynamicRetrievalMode,
} from "@google/generative-ai";
import ChatBot from "react-chatbotify";
import chatIcon from "../assets/chat-dots-fill.svg";
import "../styles/Chatbot.css";
import Showdown from "showdown";
import { getPlacesNearMe } from "../utils/placesUtils";

const formatSuggestedPlaces = (suggestedPlaces) => {
  if (!suggestedPlaces.length) {
    return "Sorry, I couldn't find any places near you.";
  }

  // Map through suggestedPlaces to create formatted cards
  return suggestedPlaces
    .map((place) => {
      const priceLevel = place.price_level
        ? "$".repeat(place.price_level)
        : "N/A";
      const rating = place.rating
        ? `${place.rating}⭐ (${place.user_rating_count} reviews)`
        : "No ratings yet";
      const imgTag = place.img
        ? `<img src="${place.img}" alt="${place.name}" style="width: 75%; border-radius: 8px;" />`
        : "";

      return `
        <div style="border: 1px solid #444; border-radius: 8px; padding: 10px; background-color: #222; box-shadow: 0 4px 6px rgba(0, 0, 0, 0.3);">
        ${imgTag}
          <h4 style="color: #fff;">${place.name}</h4>
          <p style="color: #ddd;"><strong>Rating:</strong> ${rating}</p>
          <p style="color: #ddd;"><strong>Price Level:</strong> ${priceLevel}</p>
          <p style="color: #ddd;"><strong>Address:</strong> ${place.address}</p>
          <a href="${place.google_maps_uri}" target="_blank" style="color: #1e90ff; text-decoration: none;">View on Google Maps</a>
        </div>
      `;
    })
    .join(""); // Combine all cards into one string
};

const instantiateModel = (trip, weather) => {
  const genAI = new GoogleGenerativeAI(import.meta.env.VITE_GEMINI_API_KEY);
  const model = genAI.getGenerativeModel({
    model: "gemini-1.5-flash",
    systemInstruction: `Act as a travel agent. Your name is Odysseus and your role is to provide information and tips about the travel destination. You must avoid answering questions that are irrelative to travelling.
    Suggest activities and itineraries only if the user asks you to do that.`,
    tools: [
      {
        googleSearchRetrieval: {
          dynamicRetrievalConfig: {
            mode: DynamicRetrievalMode.MODE_DYNAMIC,
            dynamicThreshold: 0.6,
          },
        },
      },
    ],
  });

  const generationConfig = {
    temperature: 0.8,
    topP: 0.95,
    topK: 64,
    maxOutputTokens: 8192,
    responseMimeType: "text/plain",
  };
  const safetySettings = [
    {
      category: HarmCategory.HARM_CATEGORY_HARASSMENT,
      threshold: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE,
    },
    {
      category: HarmCategory.HARM_CATEGORY_HATE_SPEECH,
      threshold: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE,
    },
    {
      category: HarmCategory.HARM_CATEGORY_SEXUALLY_EXPLICIT,
      threshold: HarmBlockThreshold.BLOCK_LOW_AND_ABOVE,
    },
    {
      category: HarmCategory.HARM_CATEGORY_DANGEROUS_CONTENT,
      threshold: HarmBlockThreshold.BLOCK_ONLY_HIGH,
    },
  ];

  const prompt = `I am planning a trip to ${trip.destination} from ${
    trip.depart_date
  } to ${trip.return_date}. We will be traveling ${trip.num_adults} adults, ${
    trip.num_children
  } children, and ${
    trip.num_infants
  } infants. The weather forecast  is ${JSON.stringify(weather)}`;

  return model.startChat({
    generationConfig,
    safetySettings,
    history: [
      { role: "user", parts: [{ text: prompt }] },
      {
        role: "model",
        parts: [
          {
            text: `How can I assist you on your trip in ${trip.destination}?`,
          },
        ],
      },
    ],
  });
};

// Function to render the search query markup
const renderSearchQuery = (searchQueries, searchSources) => {
  return `<div class="search-sources">
        <strong class="fs-6">Search Sources</strong>
        <ul>
          ${searchSources
            .map(
              (source) => `
            <li>
              <a href="${source.web.uri}" target="_blank">${source.web.title}</a>
            </li>`
            )
            .join("")}
        </ul>
      </div>
     
      <div class="search-suggestions">
       <strong class="fs-6">Google Search Suggestions</strong>
       <div class="suggestionsContainer">
        <div class="headline">
          <svg class="logo-dark" width="18" height="18" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">    
            <circle cx="24" cy="23" fill="#FFF" r="22"/>      
            <path d="M33.76 34.26c2.75-2.56 4.49-6.37 4.49-11.26 0-.89-.08-1.84-.29-3H24.01v5.99h8.03c-.4 2.02-1.5 3.56-3.07 4.56v.75l3.91 2.97h.88z" fill="#4285F4"/>
            <path d="M15.58 25.77A8.845 8.845 0 0 0 24 31.86c1.92 0 3.62-.46 4.97-1.31l4.79 3.71C31.14 36.7 27.65 38 24 38c-5.93 0-11.01-3.4-13.45-8.36l.17-1.01 4.06-2.85h.8z" fill="#34A853"/>
            <path d="M15.59 20.21a8.864 8.864 0 0 0 0 5.58l-5.03 3.86c-.98-2-1.53-4.25-1.53-6.64 0-2.39.55-4.64 1.53-6.64l1-.22 3.81 2.98.22 1.08z" fill="#FBBC05"/>
            <path d="M24 14.14c2.11 0 4.02.75 5.52 1.98l4.36-4.36C31.22 9.43 27.81 8 24 8c-5.93 0-11.01 3.4-13.45 8.36l5.03 3.85A8.86 8.86 0 0 1 24 14.14z" fill="#EA4335"/>
          </svg>
        </div>
        <div class="carousel">
        ${searchQueries
          .map(
            (query) => `
              <a
                class="chip"
                href="https://www.google.com/search?q=${encodeURIComponent(
                  query
                )}"
                target="_blank"
                rel="noopener noreferrer"
              >
                ${query}
              </a>`
          )
          .join("")}
        </div>
      </div>
      </div>`;
};

export default function Chatbot({ trip, weather, userLocation }) {
  const converter = new Showdown.Converter();
  let hasError = false;

  const chatSession = instantiateModel(trip, weather);

  async function run(params) {
    // For text-only input, use the gemini-pro model
    try {
      const result = await chatSession.sendMessage(params.userInput);
      let fullText = result.response.text();
      // Split the message into chunks
      let text = "";
      let offset = 0;

      // This loop simulates streaming by sending pieces of the response incrementally
      while (offset < fullText.length) {
        // Add one character at a time (or chunk of characters)
        text += fullText[offset];
        // Update the chatbot with the incremental message
        params.streamMessage(converter.makeHtml(text));

        offset += 1;

        // Delay between each character or chunk
        await new Promise((resolve) => setTimeout(resolve, 30)); // Adjust delay as needed
      }
      if (
        result.response?.candidates &&
        result.response.candidates.length > 0
      ) {
        const groundingMetadata =
          result.response.candidates[0]?.groundingMetadata || {};
        console.log(groundingMetadata);

        const searchSources = groundingMetadata.groundingChunks || [];
        const searchSuggestions = groundingMetadata.webSearchQueries || [];
        console.log(searchSources);
        console.log(searchSuggestions);

        const searchMarkup = renderSearchQuery(
          searchSuggestions,
          searchSources
        );
        text += searchMarkup;
      } // End of candidates che
      await params.streamMessage(text);
      await params.endStreamMessage();
    } catch (error) {
      hasError = true;
      console.log(error);

      await params.injectMessage("Sorry, I couldn't process your request.");
    }
  }
  const startingOptions = ["Place Near Me", "Weather"];
  const placeOptions = ["Restaurant", "Cafe", "Bakery", "Other"];
  const flow = {
    start: {
      message: `Hello, I'm Odysseus. How can I assist you about your trip in ${trip.destination}?\nSelect an option or just ask me anything!`,
      options: startingOptions,
      path: "process_options",
    },
    process_options: {
      transition: { duration: 0 },
      chatDisabled: true,
      path: async (params) => {
        switch (params.userInput) {
          case "Place Near Me":
            return "places_near_me";
          case "Weather": {
            const formattedForecasts = weather
              .map((weather) => weather.forecast) // Extract only the forecast
              .join("<br/><br/>"); // Combine with line breaks between each day's forecast

            const weatherForecast = `Here is the weather forecast for ${trip.destination}:<br/><br/>${formattedForecasts}`;
            await params.injectMessage(weatherForecast);
            return "repeat";
          }
          default:
            return "unknown_input";
        }
      },
    },
    repeat: {
      message: "Do you need help with anything else?",
      options: startingOptions,
      path: "process_options",
    },
    unknown_input: {
      message: async (params) => {
        return await run(params);
      },
      path: () => {
        if (hasError) {
          return "start";
        }
        return "uknown_input";
      },
    },
    places_near_me: {
      message: "What kind of place are you looking for?",
      options: placeOptions,
      path: "process_place_options",
    },
    process_place_options: {
      transition: { duration: 0 },
      chatDisabled: true,
      path: async (params) => {
        switch (params.userInput) {
          case "Restaurant":
          case "Cafe":
          case "Bakery": {
            if (!userLocation) {
              await params.injectMessage("Sorry, I can't find your location.");
            } else {
              await params.injectMessage(
                `Searching for ${params.userInput}s near your location...`
              );
              const places = await getPlacesNearMe(
                userLocation,
                params.userInput,
                trip.budget
              );
              await params.injectMessage(formatSuggestedPlaces(places));
            }
            return "repeat";
          }
          case "Other":
            return "free_text_prompt";
          default:
            return "unknown_input";
        }
      },
    },
    free_text_prompt: {
      message: "Please type what you're looking for:",
      path: "process_free_text",
    },
    process_free_text: {
      transition: { duration: 0 },
      chatDisabled: true,
      path: async (params) => {
        if (!params.userInput) {
          return "repeat";
        }
        await params.injectMessage(
          `Searching for "${params.userInput}" near your location...`
        );
        const results = await getPlacesNearMe(
          userLocation,
          params.userInput,
          trip.budget
        );
        await params.injectMessage(results);
        return "repeat";
      },
    },
  };

  const settings = {
    icon: null,
    footer: {
      text: "Hi",
    },
    general: {
      showFooter: false,
    },
    header: {
      title: "Odysseus",
      showAvatar: false,
    },
    notification: {
      disabled: true,
    },
    tooltip: {
      mode: "NEVER",
    },
    userBubble: { dangerouslySetInnerHtml: true },
    botBubble: { dangerouslySetInnerHtml: true },
  };

  return (
    <ChatBot
      flow={flow}
      settings={settings}
      themes={{ id: "midnight_black", version: "0.1.0" }}
    />
  );
}
