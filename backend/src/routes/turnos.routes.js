const router = require("express").Router();
const c = require("../controllers/turnos.controller");

router.get("/turnos", c.listar);
router.post("/turnos", c.crear);
router.get("/turnos/:id", c.obtener);
router.put("/turnos/:id", c.actualizar);
router.delete("/turnos/:id", c.eliminar);

module.exports = router;
