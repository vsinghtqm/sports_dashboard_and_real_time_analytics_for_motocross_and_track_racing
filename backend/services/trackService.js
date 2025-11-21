const { Race } = require('../models');
const { Op, Sequelize } = require('sequelize');

exports.getTrackNamesByEventAndYear = async (event, year) => {
  return await Race.findAll({
    attributes: [
      [Sequelize.col('location'), 'location'],
    ],
    where: {
      event,
      year,
    },
    group: ['location'],
    order: [['location', 'ASC']],
    raw: true,
  });
};
