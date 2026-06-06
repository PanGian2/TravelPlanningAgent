import axios from "axios";
import ClearDay from "../assets/weatherIcons/clear-day.svg";
import PartlyCloudyDay from "../assets/weatherIcons/partly-cloudy-day.svg";
import PartlyCloudyNight from "../assets/weatherIcons/partly-cloudy-night.svg";
import Rain from "../assets/weatherIcons/rain.svg";
import RainSnow from "../assets/weatherIcons/rain-snow.svg";
import RainSnowShowersDay from "../assets/weatherIcons/rain-snow-showers-day.svg";
import RainSnowShowersNight from "../assets/weatherIcons/rain-snow-showers-night.svg";
import ShowersDay from "../assets/weatherIcons/showers-day.svg";
import ShowersNight from "../assets/weatherIcons/showers-night.svg";
import Sleet from "../assets/weatherIcons/sleet.svg";
import Snow from "../assets/weatherIcons/snow.svg";
import SnowShowersDay from "../assets/weatherIcons/snow-showers-day.svg";
import SnowShowersNight from "../assets/weatherIcons/snow-showers-night.svg";
import Thunder from "../assets/weatherIcons/thunder.svg";
import ThunderRain from "../assets/weatherIcons/thunder-rain.svg";
import ThunderShowersDay from "../assets/weatherIcons/thunder-showers-day.svg";
import ThunderShowersNight from "../assets/weatherIcons/thunder-showers-night.svg";
import Cloudy from "../assets/weatherIcons/cloudy.svg";
import Fog from "../assets/weatherIcons/fog.svg";
import Hail from "../assets/weatherIcons/hail.svg";
import Wind from "../assets/weatherIcons/wind.svg";
import ClearNight from "../assets/weatherIcons/clear-night.svg";
import { formatDate } from "./formatDate";

const key = import.meta.env.VITE_VISUAL_CROSSING_API_KEY;

export const getWeatherForecast = async (
  forceRefresh = false,
  destination,
  startDate,
  endDate
) => {
  const cacheKey = "weatherData";
  const cacheTTL = 3 * 24 * 60 * 60 * 1000; // 3 days in milliseconds

  const cachedData = localStorage.getItem(cacheKey);
  const cachedTimestamp = localStorage.getItem(`${cacheKey}-timestamp`);

  if (!forceRefresh && cachedData && cachedTimestamp) {
    const timeElapsed = Date.now() - parseInt(cachedTimestamp, 10);

    if (timeElapsed < cacheTTL) {
      // Use cached data if within TTL
      return JSON.parse(cachedData);
    }
  }

  const url = `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${encodeURIComponent(
    destination
  )}/${startDate}/${endDate}?unitGroup=metric&include=days&key=${key}&contentType=json`;
  console.log(url);

  const response = await axios.get(url).then((response) => response.data);

  let completeForecast = [];
  response.days.forEach((day) => {
    // Initialize response message
    let weatherMessage =
      "The weather forecast for <strong>" +
      formatDate(day.datetime) +
      "</strong> is as follows: <br/>";
    weatherMessage += `Generally it will be ${day.description} The temperatures will range from <strong>${day.tempmin}°C </strong>to <strong>${day.tempmax}°C</strong>. <br/>`;
    // Check if precipitation type exists
    if (day.preciptype && day.preciptype.length > 0) {
      // Check for rain
      if (day.preciptype.includes("rain")) {
        weatherMessage += `There is a <strong>${day.precipprob}%</strong> chance of rain with an expected precipitation of ${day.precip} mm. `;
        weatherMessage += `Rain will cover about ${day.precipcover}% of the day. <br/>`;
      }
      // Check for snow
      if (day.preciptype.includes("snow")) {
        weatherMessage += `There is a <strong>${day.precipprob}%</strong> chance of snow with an expected precipitation of ${day.precip} mm. `;
        weatherMessage += `Snow will cover about ${day.precipcover}% of the day. <br/>`;
      }
      // Check for freezing rain or ice
      if (
        day.preciptype.includes("freezingrain") ||
        day.preciptype.includes("ice")
      ) {
        weatherMessage += `Freezing rain or icy conditions are expected with a <strong>${day.precipprob}%<strong/> chance and ${day.precip} mm of precipitation. <br/>`;
      }
    }
    // Add a general summary if no specific precip type is provided
    else if (!day.preciptype || day.preciptype.length === 0) {
      if (day.precipprob > 0) {
        weatherMessage += `There is a ${day.precipprob}% chance of precipitation.<br/>`;
      } else {
        weatherMessage += "There is no precipitation expected. <br/>";
      }
    }
    completeForecast.push({
      day: day.datetime,
      forecast: weatherMessage,
      icon: weatherIcons[day.icon],
    });
  });
  localStorage.setItem(cacheKey, JSON.stringify(completeForecast));
  localStorage.setItem(`${cacheKey}-timestamp`, Date.now().toString());
  return completeForecast;
};

export const weatherIcons = {
  "clear-day": ClearDay,
  "clear-night": ClearNight,
  cloudy: Cloudy,
  fog: Fog,
  hail: Hail,
  "partly-cloudy-day": PartlyCloudyDay,
  "partly-cloudy-night": PartlyCloudyNight,
  "rain-snow-showers-day": RainSnowShowersDay,
  "rain-snow-showers-night": RainSnowShowersNight,
  "rain-snow": RainSnow,
  rain: Rain,
  "showers-day": ShowersDay,
  "showers-night": ShowersNight,
  sleet: Sleet,
  "snow-showers-day": SnowShowersDay,
  "snow-showers-night": SnowShowersNight,
  snow: Snow,
  "thunder-rain": ThunderRain,
  "thunder-showers-day": ThunderShowersDay,
  "thunder-showers-night": ThunderShowersNight,
  thunder: Thunder,
  wind: Wind,
};
