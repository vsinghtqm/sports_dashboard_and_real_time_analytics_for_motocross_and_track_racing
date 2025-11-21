const Client = require("../db");
require("dotenv").config();

/*****category *****/
const categoryService = require("../services/categoryService");
const riderService = require("../services/riderService");
const lapService = require("../services/lapService");
const raceService = require("../services/raceService");
const eventService = require("../services/eventService");
const trackService = require("../services/trackService");
const lapSummaryService = require("../services/lapSummaryService");
const weatherService = require("../services/weatherService");

const compareService = require("../services/compareService");
const { createLapDataFormat, analyzeRiders } = require("../utils/lapUtils");

exports.getAllCategoriesList = async (req, res) => {
  try {
    const categories = await categoryService.getAllCategories();
    res.json(categories);
  } catch (err) {
    res.status(500).send(err.message);
  }
};

/*****fetch all  *****/
exports.getRiderList = async (req, res) => {
  try {
    const category_id = req.query.category_id;

    if (!category_id) {
      return res.status(400).json({ message: "Missing category_id in query" });
    }

    const riders = await riderService.getRiderListByCategory(category_id);
    res.status(200).json(riders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Endpoint to get laps based on race_id
exports.getLaps = async (req, res) => {
  const raceId = req.query.race_id;

  if (!raceId) {
    return res.status(400).json({ message: "Missing race_id in query" });
  }

  try {
    const laps = await lapService.getLapsByRaceId(raceId);
    res.status(200).json(laps);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Endpoint to get races
exports.getRaces = async (req, res) => {
  const {
    race_id,
    event,
    year,
    category,
    sessionType,
    trackName,
    isComparing,
    riderId,
  } = req.query;

  try {
    if (race_id) {
      const races = await raceService.getRaceById(race_id);
      return res.json(races);
    }

    const races = await raceService.getFilteredRaces({
      event,
      year,
      category,
      sessionType,
      trackName,
      isComparing: isComparing === "true",
      riderId,
    });

    res.json(races);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getEvents = async (req, res) => {
  const { category, riderId } = req.query;

  if (!category || !riderId) {
    return res.status(400).json({ message: "Missing category or riderId" });
  }

  try {
    const events = await eventService.getEventsByCategoryAndRider(
      category,
      riderId
    );
    res.json(events);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getTrackNames = async (req, res) => {
  const { event, year } = req.query;

  if (!event || !year) {
    return res.status(400).json({ message: "Missing event or year" });
  }

  try {
    const trackNames = await trackService.getTrackNamesByEventAndYear(
      event,
      year
    );
    res.json(trackNames);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getSummary = async (req, res) => {
  const { race_id } = req.query;

  if (!race_id) {
    return res.status(400).json({ message: "Missing race_id in query" });
  }

  try {
    const data = await lapSummaryService.getLatestLapsSummaryByRaceId(race_id);
    res.json(data);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/* TODO:
Proxy error: Could not proxy request /api/weather/current?latitude=43.8054663&longitude=-87.9943079 from localhost:3000 to http://localhost:5000.
See https://nodejs.org/api/errors.html#errors_common_system_errors for more information (ECONNREFUSED).
*/


exports.compareRiders = async (req, res) => {
  const { race1_id, racer1_id, race2_id, racer2_id } = req.query;

  try {
    const race1 = await compareService.getLapData(racer1_id, race1_id);
    const race2 = await compareService.getLapData(racer2_id, race2_id);

    const racer1Data = await createLapDataFormat(race1);
    const racer2Data = await createLapDataFormat(race2);

    const combinedData = [...racer1Data, ...racer2Data];
    const summary = await analyzeRiders(combinedData);

    res.json(summary);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
