const Turno = require("../models/Turno");

const listar = async (req, res) => {
  const turnos = await Turno.findAll({ order: [["id", "DESC"]] });
  res.json(turnos);
};

const crear = async (req, res) => {
  const { cliente, servicio, fecha, hora, estado } = req.body;
  const turno = await Turno.create({ cliente, servicio, fecha, hora, estado });
  res.status(201).json(turno);
};

const obtener = async (req, res) => {
  const turno = await Turno.findByPk(req.params.id);
  if (!turno) return res.status(404).json({ error: "Turno no encontrado" });
  res.json(turno);
};

const actualizar = async (req, res) => {
  const turno = await Turno.findByPk(req.params.id);
  if (!turno) return res.status(404).json({ error: "Turno no encontrado" });

  const { cliente, servicio, fecha, hora, estado } = req.body;
  await turno.update({ cliente, servicio, fecha, hora, estado });

  res.json(turno);
};

const eliminar = async (req, res) => {
  const turno = await Turno.findByPk(req.params.id);
  if (!turno) return res.status(404).json({ error: "Turno no encontrado" });

  await turno.destroy();
  res.json({ ok: true, mensaje: "Turno eliminado" });
};

module.exports = { listar, crear, obtener, actualizar, eliminar };
