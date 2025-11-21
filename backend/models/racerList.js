const { DataTypes } = require("sequelize");

module.exports = (sequelize) => {
  const RacerList = sequelize.define(
    "RacerList",
    {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
      },
      name: {
        type: DataTypes.STRING(100),
        allowNull: false,
      },
      team: {
        type: DataTypes.STRING(100),
        allowNull: true,
      },
      birth_date: {
        type: DataTypes.DATEONLY,
        allowNull: true,
      },
      address: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      height: {
        type: DataTypes.DECIMAL(4, 2),
        allowNull: true,
      },
      weight: {
        type: DataTypes.DECIMAL(5, 2),
        allowNull: true,
      },
      bike: {
        type: DataTypes.STRING(100),
        allowNull: true,
      },
      image: {
        type: DataTypes.STRING(255),
        allowNull: true,
      },
      make: {
        type: DataTypes.STRING, // No length specified in DDL, defaults to TEXT/VARCHAR
        allowNull: true,
      },
      category_code: {
        type: DataTypes.STRING(50),
        allowNull: true,
      },
      racer_number: {
        type: DataTypes.INTEGER,
        allowNull: true,
      },
    },
    {
      tableName: "racer_list",
      schema: "public",
      timestamps: false,
    }
  );

  RacerList.associate = (models) => {
    RacerList.hasOne(models.Racer, {
      foreignKey: "racer_id",
    });

    RacerList.hasMany(models.RacerCategoryList, {
      foreignKey: "racer_id",
    });
  };

  return RacerList;
};
