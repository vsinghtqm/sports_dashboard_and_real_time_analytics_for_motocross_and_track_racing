const fs = require("fs");
const path = require("path");
const Sequelize = require("sequelize");
const sequelize = require("./sequelize"); // your actual Sequelize instance

const db = {};

fs.readdirSync(__dirname)
  .filter(
    (file) =>
      file !== "index.js" && file !== "sequelize.js" && file.endsWith(".js")
  )
  .forEach((file) => {
    const model = require(path.join(__dirname, file))(
      sequelize,
      Sequelize.DataTypes
    );
    db[model.name] = model;
  });

Object.values(db).forEach((model) => {
  if (model.associate) {
    model.associate(db);
  }
});

db.sequelize = sequelize;
db.Sequelize = Sequelize;

module.exports = db;
