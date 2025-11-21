const { DataTypes } = require("sequelize");

module.exports = (sequelize) => {
  const RacerCategoryList = sequelize.define(
    "RacerCategoryList",
    {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
      },
      racer_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      category_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      status: {
        type: DataTypes.INTEGER,
        allowNull: true,
      },
      category_code: {
        type: DataTypes.STRING(50),
        allowNull: true,
      },
    },
    {
      tableName: "racer_category_list",
      schema: "public",
      timestamps: false,
      indexes: [
        {
          unique: true,
          fields: ["racer_id", "category_code", "status"],
          name: "unique_racer_category",
        },
      ],
    }
  );

  RacerCategoryList.associate = (models) => {
    RacerCategoryList.belongsTo(models.RacerList, {
      foreignKey: "racer_id",
    });

    RacerCategoryList.belongsTo(models.Category, {
      foreignKey: "category_id",
      targetKey: "id",
    });
  };

  return RacerCategoryList;
};
