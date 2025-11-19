const { Sequelize } = require("sequelize");
const sequelize = new Sequelize(
  "supportspace",
  "supportspace",
  "supportspace",
  {
    host: "localhost",
    dialect: "postgres",
    logging: "false",
  }
);

module.exports = sequelize;