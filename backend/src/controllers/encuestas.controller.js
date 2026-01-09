const Encuesta = require("../models/Encuesta");

exports.estado = (req, res) => res.json({ ok: true, grupo: 5, modulo: "encuestas" });

exports.listar = async (req, res) => {
  const data = await Encuesta.findAll({ order: [["id", "DESC"]] });
  res.json(data);
};

exports.crear = async (req, res) => {
  const { titulo, descripcion, estado } = req.body;
  const encuesta = await Encuesta.create({ titulo, descripcion, estado });
  res.status(201).json(encuesta);
};

exports.obtener = async (req, res) => {
  const encuesta = await Encuesta.findByPk(req.params.id);
  if (!encuesta) return res.status(404).json({ error: "Encuesta no encontrada" });
  res.json(encuesta);
};

exports.actualizar = async (req, res) => {
  const encuesta = await Encuesta.findByPk(req.params.id);
  if (!encuesta) return res.status(404).json({ error: "Encuesta no encontrada" });
  const { titulo, descripcion, estado } = req.body;
  await encuesta.update({ titulo, descripcion, estado });
  res.json(encuesta);
};

exports.eliminar = async (req, res) => {
  const encuesta = await Encuesta.findByPk(req.params.id);
  if (!encuesta) return res.status(404).json({ error: "Encuesta no encontrada" });
  await encuesta.destroy();
  res.json({ ok: true, mensaje: "Encuesta eliminada" });
};
