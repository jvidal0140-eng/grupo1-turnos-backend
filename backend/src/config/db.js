const { Sequelize } = require("sequelize");

const sequelize = new Sequelize("pwebg1", "pwebg1", "pwebg1.2025", {
  host: "grupofmo.com",
  port: 3306,
  dialect: "mariadb",
  logging: false
});

module.exports = { sequelize };
