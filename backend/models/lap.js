const { DataTypes } = require("sequelize");

module.exports = (sequelize) => {
  const Lap = sequelize.define(
    "Lap",
    {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
      },
      racer_id: {
        type: DataTypes.INTEGER,
        allowNull: true,
      },
      lapindex: {
        type: DataTypes.INTEGER,
        allowNull: true,
      },
      time: {
        type: DataTypes.DECIMAL(16, 10),
        allowNull: true,
      },
      s1: {
        type: DataTypes.DECIMAL(16, 10),
        allowNull: true,
      },
      s2: {
        type: DataTypes.DECIMAL(16, 10),
        allowNull: true,
      },
      s3: {
        type: DataTypes.DECIMAL(16, 10),
        allowNull: true,
      },
      s4: {
        type: DataTypes.DECIMAL(16, 10),
        allowNull: true,
      },
      s5: {
        type: DataTypes.DECIMAL(16, 10),
        allowNull: true,
      },
      speed: {
        type: DataTypes.DECIMAL(16, 10),
        allowNull: true,
      },
      pit: {
        type: DataTypes.BOOLEAN,
        allowNull: true,
      },
      race_id: {
        type: DataTypes.INTEGER,
        allowNull: true,
      },
    },
    {
      tableName: "lap",
      schema: "public",
      timestamps: false,
      indexes: [
        {
          unique: true,
          fields: ["racer_id", "lapindex"],
        },
      ],
    }
  );

  Lap.associate = (models) => {
    Lap.belongsTo(models.Racer, {
      foreignKey: "racer_id",
    });

    Lap.belongsTo(models.Race, {
      foreignKey: "race_id",
    });
  };

  return Lap;
};
