const { DataTypes } = require("sequelize");
const { sequelize } = require("../config/db");

const Turno = sequelize.define("Turno", {
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  cliente: { type: DataTypes.STRING(100), allowNull: false },
  servicio: { type: DataTypes.STRING(100), allowNull: false },
  fecha: { type: DataTypes.DATEONLY, allowNull: false },
  hora: { type: DataTypes.STRING(10), allowNull: false },
  estado: { 
    type: DataTypes.ENUM("PENDIENTE", "CONFIRMADO", "CANCELADO"),
    defaultValue: "PENDIENTE"
  }
}, { tableName: "turnos" });

module.exports = Turno;
