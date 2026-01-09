const app = require("./app");
const { sequelize } = require("./config/db");
require("./models/Turno");

const PORT = process.env.PORT || 5557;

(async () => {
  try {
    await sequelize.authenticate();
    await sequelize.sync();
    console.log("✅ Conectado a BD y tablas listas");
  } catch (e) {
    console.log("⚠️ No se pudo conectar a la BD (pero el servidor igual arranca).");
    console.log("⚠️ Motivo:", e.message);
  }

  app.listen(PORT, () => {
    console.log(`✅ Backend Grupo 1 corriendo: http://localhost:${PORT}/api/v1/estado`);
  });
})();
