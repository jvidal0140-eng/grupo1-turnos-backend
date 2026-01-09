const { DataTypes } = require("sequelize");
const { sequelize } = require("../config/db");

const Encuesta = sequelize.define("Encuesta", {
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  titulo: { type: DataTypes.STRING(150), allowNull: false },
  descripcion: { type: DataTypes.STRING(500), allowNull: true },
  estado: { type: DataTypes.ENUM("ACTIVA", "INACTIVA"), defaultValue: "ACTIVA" }
}, { tableName: "encuestas" });

module.exports = Encuesta;
