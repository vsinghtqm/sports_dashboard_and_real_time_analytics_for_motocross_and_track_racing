const weatherAPI = require("../utils/weather");

exports.getCurrentWeather = async (latitude, longitude) => {
  return await weatherAPI.getCurrentWeather(latitude, longitude);
};

exports.getHistoricalWeather = async (latitude, longitude, start, end) => {
  return await weatherAPI.getHistoricalWeather(latitude, longitude, start, end);
};
