const express = require("express");
const router = express.Router();
const {
  getAllCategoriesList,
  getRiderList,
  insertRacer,
  getRaces,
  getLaps,
  getEvents,
  getTrackNames,
  getCurrentWeather,
  getHistoricalWeather,
  compareRiders,
  getSummary,
} = require("../controllers/DashboardController");

router.get("/category/list", getAllCategoriesList);
router.get("/rider/list", getRiderList);
router.get("/insert/racer", insertRacer);
router.get("/laps", getLaps);
router.get("/summary", getSummary);
router.get("/races", getRaces);
router.get("/events", getEvents);
router.get("/track-name", getTrackNames);
router.get("/weather/current", getCurrentWeather);
router.get("/weather/historical", getHistoricalWeather);
router.get("/racer-compare", compareRiders);
module.exports = router;
