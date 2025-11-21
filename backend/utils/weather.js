const axios = require('axios');
const NodeCache = require('node-cache');
require('dotenv').config();
// Cache setup
const cache = new NodeCache({ stdTTL: 0, checkperiod: 60 });
const FORECAST_TTL = 1800; // 30 minutes in seconds
const HISTORICAL_TTL = 0; // Infinite caching

// OpenMeteo API base URL
const BASE_URL = process.env.OPEN_METEO_BASE_URL;
const HISTORICAL_BASE_URL = process.env.OPEN_METEO_HISTORICAL_DATA_URL; // Hypothetical URL for historical data

// Helper function to make API requests
async function fetchWeather(url) {
    try {
        const response = await axios.get(url);
        return response.data;
    } catch (error) {
        console.error('API request failed:', error);
        throw error;
    }
}

async function getCurrentWeather(latitude, longitude) {
    const cacheKey = `current-${latitude}-${longitude}`;
    const cached = cache.get(cacheKey);
    //if (cached) return cached;

    const url = `${BASE_URL}?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,rain,showers,weather_code,surface_pressure,wind_speed_10m,wind_direction_10m,wind_gusts_10m&hourly=temperature_2m,rain,weather_code,surface_pressure,wind_speed_10m,wind_direction_10m&daily=weather_code,temperature_2m_max,temperature_2m_min,rain_sum`;
    const data = await fetchWeather(url);
    if (data) {
        cache.set(cacheKey, data, FORECAST_TTL);
        return data;
    } else {
        throw new Error("No current weather data found");
    }
}

async function getHistoricalWeather(latitude, longitude, start_date, end_date) {
    const cacheKey = `historical-${latitude}-${longitude}-${start_date}-${end_date}`;
    const cached = cache.get(cacheKey);
    if (cached) return cached;

    const url = `${HISTORICAL_BASE_URL}?latitude=${latitude}&longitude=${longitude}&start_date=${start_date}&end_date=${end_date}&hourly=&hourly=temperature_2m,rain,weather_code,surface_pressure,wind_speed_10m,wind_direction_10m&daily=weather_code,temperature_2m_max,temperature_2m_min,rain_sum`;
    const data = await fetchWeather(url);
    cache.set(cacheKey, data, HISTORICAL_TTL);
    return data;
}

module.exports = {
    getCurrentWeather,
    getHistoricalWeather
};
