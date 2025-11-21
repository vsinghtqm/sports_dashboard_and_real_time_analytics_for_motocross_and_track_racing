const { Lap, Racer, RacerList, sequelize } = require("../models");

exports.getLapData = async (racerId, raceId) => {
  const data = await Lap.findAll({
    where: { race_id: raceId },
    attributes: {
      include: [
        [sequelize.col("Racer.id"), "racer_id"],
        [sequelize.col("Racer.number"), "number"],
        [sequelize.col("Racer.name"), "name"],
        [sequelize.col("Racer.make"), "make"],
        [sequelize.col("Racer.position"), "position"],
        [sequelize.col("Racer.RacerList.id"), "racer_list_id"],
        [sequelize.col("Racer.RacerList.name"), "racer_list_name"],
        [sequelize.col("Racer.RacerList.make"), "racer_list_make"],
      ],
    },
    include: [
      {
        model: Racer,
        where: { racer_id: racerId },
        attributes: [],
        include: [
          {
            model: RacerList,
            attributes: [],
          },
        ],
      },
    ],
    order: [
      ["Racer", "position", "ASC"],
      ["lapindex", "ASC"],
    ],
    raw: true,
  });

  return data;
};
