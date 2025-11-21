const { DataTypes } = require("sequelize");

module.exports = (sequelize) => {
  const Race = sequelize.define(
    "Race",
    {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
      },
      location: {
        type: DataTypes.STRING(50),
        allowNull: true,
      },
      name: {
        type: DataTypes.STRING(255),
        allowNull: true,
      },
      event: {
        type: DataTypes.STRING(50),
        allowNull: true,
      },
      status: {
        type: DataTypes.STRING(50),
        allowNull: true,
      },
      status_details: {
        type: DataTypes.STRING(100),
        allowNull: true,
      },
      elapsed: {
        type: DataTypes.DECIMAL(16, 10),
        allowNull: true,
      },
      lapstogo: {
        type: DataTypes.INTEGER,
        allowNull: true,
      },
      flagcolor: {
        type: DataTypes.STRING(50),
        allowNull: true,
      },
      race_hash: {
        type: DataTypes.STRING(255),
        allowNull: true,
        unique: true,
      },
      year: {
        type: DataTypes.INTEGER,
        allowNull: true,
        defaultValue: sequelize.literal(
          "EXTRACT(year FROM CURRENT_DATE)::integer"
        ),
      },
      fulldate: {
        type: DataTypes.DATEONLY,
        allowNull: true,
        defaultValue: sequelize.literal("CURRENT_DATE"),
      },
      race_data_type: {
        type: DataTypes.INTEGER,
        allowNull: true,
        defaultValue: 1,
      },
      session_type: {
        type: DataTypes.STRING(50),
        allowNull: true,
      },
      category_code: {
        type: DataTypes.STRING(20),
        allowNull: true,
      },
      is_calculated: {
        type: DataTypes.INTEGER,
        allowNull: true,
        defaultValue: 0,
      },
    },
    {
      tableName: "race",
      schema: "public",
      timestamps: false,
    }
  );

  Race.associate = (models) => {
    Race.hasMany(models.Racer, {
      foreignKey: "race_id",
    });

    Race.hasMany(models.Lap, {
      foreignKey: "race_id",
    });

    Race.belongsTo(models.Category, {
      foreignKey: "category_code",
      targetKey: "id",
    });
  };

  return Race;
};
