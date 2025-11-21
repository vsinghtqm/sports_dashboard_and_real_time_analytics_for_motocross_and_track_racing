const { Race, Racer, Lap } = require('../models');
const { Op } = require('sequelize');

exports.getRaceById = async (raceId) => {
  return await Race.findAll({
    where: { id: raceId },
    raw: true,
  });
};

exports.getFilteredRaces = async ({
  event,
  year,
  category,
  sessionType,
  trackName,
  isComparing,
  riderId,
}) => {
  const whereRace = {
    event,
    year,
  };

  if (trackName && trackName !== 'null') {
    whereRace.location = trackName;
  }

  if (sessionType && sessionType !== 'null') {
    whereRace.session_type = sessionType;
  }

  if (category && category !== 'null') {
    whereRace[Op.or] = [
      { category_code: category },
      { name: { [Op.iLike]: `%${category}%` } },
    ];
  }

  const whereRacer = {};
  if (riderId && riderId !== 'null') {
    whereRacer.racer_id = riderId;
  }

  if (isComparing) {
    whereRacer.best_lap = { [Op.ne]: 0 };
  }

  const races = await Race.findAll({
    where: whereRace,
    include: [
      {
        model: Racer,
        required: true,
        where: whereRacer,
        attributes: ['best_lap', 'position'],
        include: [
          {
            model: Lap,
            required: true,
            attributes: [], // Just used to enforce join
          },
        ],
      },
    ],
    order: isComparing
      ? [[Racer, 'best_lap', 'ASC']]
      : [['id', 'DESC']],
  });

  // Flatten output: one object per race, include best_lap and position from the first matching Racer
  return races.map((race) => {
    const raceData = race.toJSON();
    const racer = raceData.Racers?.[0] || {};
    delete raceData.Racers;
    return {
      ...raceData,
      best_lap: racer.best_lap ?? null,
      position: racer.position ?? null,
    };
  });
};
