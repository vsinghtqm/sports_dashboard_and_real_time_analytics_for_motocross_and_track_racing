const { Lap, Racer, sequelize } = require("../models");
const { Op } = require("sequelize");

exports.getLatestLapsSummaryByRaceId = async (raceId) => {
  // Step 1: Get latest lap index for each racer
  const latestLapIndexes = await Lap.findAll({
    attributes: [
      "racer_id",
      [sequelize.fn("MAX", sequelize.col("lapindex")), "max_lapindex"],
    ],
    group: ["racer_id"],
    raw: true,
  });

  // Build composite condition: (racer_id, lapindex) match
  const lapConditions = latestLapIndexes.map(({ racer_id, max_lapindex }) => ({
    racer_id,
    lapindex: max_lapindex,
  }));

  // Step 2: Fetch those laps, including racer & race filter
  const summary = await Lap.findAll({
    where: {
      [Op.or]: lapConditions,
    },
    attributes: [
      // Lap fields
      ["lapindex", "lap"],
      ["s1", "current_s1"],
      ["s2", "current_s2"],
      ["s3", "current_s3"],
      ["s4", "current_s4"],
      ["s5", "current_s5"],
      ["speed", "current_speed"],
      ["racer_id", "racer_id"],

      // Dynamically flatten Racer fields
      ...Object.keys(Racer.rawAttributes).map((attr) => [
        sequelize.col(`Racer.${attr}`),
        attr,
      ]),
    ],
    include: [
      {
        model: Racer,
        where: { race_id: raceId },
        required: true,
        attributes: [], // important: don’t select separately
      },
    ],
    order: [[{ model: Racer }, "position", "ASC"]],
    raw: true,
    nest: false, // flat key-value output
  });
  return summary;
};
