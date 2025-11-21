const { Lap, Racer, sequelize } = require('../models');

exports.getLapsByRaceId = async (raceId) => {
  return await Lap.findAll({
    include: [
      {
        model: Racer,
        attributes: [],
        where: { race_id: raceId },
        required: true,
      },
    ],
    attributes: [
      'id',
      'lapindex',
      'pit',
      'race_id',
      'racer_id',
      's1',
      's2',
      's3',
      's4',
      's5',
      'speed',
      'time',
      [sequelize.col('Racer.name'), 'name'],
      [sequelize.col('Racer.make'), 'make'],
      [sequelize.col('Racer.number'), 'number'],
      [sequelize.col('Racer.position'), 'position'],
    ],
    order: [
      [sequelize.col('Racer.position'), 'ASC'],
      ['lapindex', 'ASC'],
    ],
    raw: true,
    nest: false,
  });
};
