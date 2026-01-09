const express = require("express");
const cors = require("cors");
const morgan = require("morgan");

const app = express();

app.use(cors());
app.use(morgan("dev"));
app.use(express.json());

app.get("/api/v1/estado", (req, res) => {
  res.json({ ok: true, grupo: 1, modulo: "turnos" });
});

app.use("/api/v1", require("./routes/turnos.routes"));

module.exports = app;
