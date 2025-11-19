const { DataTypes } = require("sequelize");
const sequelize = require("../../config/database");

const Department = sequelize.define(
  "departments",
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    name: { type: DataTypes.STRING, unique: true },
    code: { type: DataTypes.STRING, unique: true },
  },
  {
    timestamps: true,
    paranoid: true,
  }
);

module.exports = Department;
