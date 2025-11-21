const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const Category = sequelize.define('Category', {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true, // because of `serial4`
      allowNull: false,
    },
    name: {
      type: DataTypes.STRING(100),
      allowNull: false,
    },
    sort_name: {
      type: DataTypes.STRING(50),
      allowNull: false,
    },
  }, {
    tableName: 'category',   // maps to public.category
    timestamps: false,       // disable createdAt/updatedAt
    schema: 'public',
  });

  Category.associate = (models) => {
    // link to RacerCategoryList
    Category.hasMany(models.RacerCategoryList, {
      foreignKey: 'category_id',
      sourceKey: 'id',
    });
  };

  return Category;
};
