const { RacerList, RacerCategoryList, sequelize } = require("../models");

exports.getRiderListByCategory = async (category_id) => {
  return await RacerList.findAll({
    include: [
      {
        model: RacerCategoryList,
        where: { category_id },
        attributes: [],
      },
    ],
    attributes: [
      "id",
      [sequelize.fn("MIN", sequelize.col("RacerList.name")), "name"],
      [sequelize.fn("MIN", sequelize.col("RacerList.address")), "address"],
      [sequelize.fn("MIN", sequelize.col("RacerList.make")), "make"],
      [
        sequelize.fn("MIN", sequelize.col("RacerCategoryLists.status")),
        "status",
      ],
      [sequelize.col("RacerCategoryLists.category_id"), "category_id"],
    ],
    group: ["RacerList.id", "RacerCategoryLists.category_id"],
    order: [["id", "ASC"]],
    raw: true,
  });
};
