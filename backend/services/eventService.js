const { Race, Racer, Lap, sequelize } = require('../models');
const { Op } = require('sequelize');

exports.getEventsByCategoryAndRider = async (category, riderId) => {
  return await Race.findAll({
    attributes: ['event', 'year'],
    where: {
      event: { [Op.ne]: null },
      year: { [Op.ne]: null },
      [Op.or]: [
        { category_code: category },
        { name: { [Op.iLike]: `%${category}%` } },
      ],
    },
    include: [
      {
        model: Racer,
        required: true,
        where: { racer_id: riderId },
        include: [
          {
            model: Lap,
            required: true,
            attributes: [], // only to ensure join
          },
        ],
        attributes: [], // do not return racer fields
      },
    ],
    group: ['Race.event', 'Race.year'],
    order: [
      ['year', 'DESC'],
      ['event', 'ASC'],
    ],
    raw: true,
  });
};