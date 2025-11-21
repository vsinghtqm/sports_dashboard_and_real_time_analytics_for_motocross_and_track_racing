const { DataTypes } = require("sequelize");

module.exports = (sequelize) => {
  const Racer = sequelize.define(
    "Racer",
    {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      race_id: {
        type: DataTypes.INTEGER,
        allowNull: true,
      },
      position: {
        type: DataTypes.INTEGER,
        allowNull: true,
      },
      number: {
        type: DataTypes.INTEGER,
        allowNull: true,
      },
      name: {
        type: DataTypes.STRING(255),
        allowNull: true,
      },
      make: {
        type: DataTypes.STRING(50),
        allowNull: true,
      },
      best_lap: DataTypes.DECIMAL(16, 10),
      diff: DataTypes.DECIMAL(16, 10),
      gap: DataTypes.DECIMAL(16, 10),
      last_lap: DataTypes.DECIMAL(16, 10),
      s1: DataTypes.DECIMAL(16, 10),
      s2: DataTypes.DECIMAL(16, 10),
      s3: DataTypes.DECIMAL(16, 10),
      s4: DataTypes.DECIMAL(16, 10),
      s5: DataTypes.DECIMAL(16, 10),
      speed: DataTypes.DECIMAL(16, 10),
      avg_lap_time: DataTypes.DECIMAL(16, 10),
      min_lap_time: DataTypes.DECIMAL(16, 10),
      max_lap_time: DataTypes.DECIMAL(16, 10),
      avg_speed: DataTypes.DECIMAL(16, 10),
      min_speed: DataTypes.DECIMAL(16, 10),
      max_speed: DataTypes.DECIMAL(16, 10),
      avg_s1: DataTypes.DECIMAL(16, 10),
      min_s1: DataTypes.DECIMAL(16, 10),
      max_s1: DataTypes.DECIMAL(16, 10),
      avg_s2: DataTypes.DECIMAL(16, 10),
      min_s2: DataTypes.DECIMAL(16, 10),
      max_s2: DataTypes.DECIMAL(16, 10),
      avg_s3: DataTypes.DECIMAL(16, 10),
      min_s3: DataTypes.DECIMAL(16, 10),
      max_s3: DataTypes.DECIMAL(16, 10),
      avg_s4: DataTypes.DECIMAL(16, 10),
      min_s4: DataTypes.DECIMAL(16, 10),
      max_s4: DataTypes.DECIMAL(16, 10),
      avg_s5: DataTypes.DECIMAL(16, 10),
      min_s5: DataTypes.DECIMAL(16, 10),
      max_s5: DataTypes.DECIMAL(16, 10),
      pit: {
        type: DataTypes.BOOLEAN,
        allowNull: true,
      },
      current_sector: {
        type: DataTypes.INTEGER,
        allowNull: true,
      },
      last_crossed_start: {
        type: DataTypes.DATE,
        allowNull: true,
      },
      is_calculated: {
        type: DataTypes.INTEGER,
        defaultValue: 0,
      },
      racer_id: {
        type: DataTypes.INTEGER,
        allowNull: true,
      },
    },
    {
      tableName: "racer",
      schema: "public",
      timestamps: false,
      indexes: [
        {
          unique: true,
          fields: ["name", "race_id"],
        },
      ],
    }
  );

  Racer.associate = (models) => {
    Racer.belongsTo(models.Race, {
      foreignKey: "race_id",
    });

    Racer.hasMany(models.Lap, {
      foreignKey: "racer_id",
    });

    Racer.belongsTo(models.RacerList, {
      foreignKey: "racer_id",
    });
  };

  return Racer;
};
