const express = require("express");
const tarefaRoutes = require("./tarefaRoutes");

const router = express.Router();

router.use("/categorias", categoriaRoutes);
router.use("/tarefas", tarefaRoutes);


const categoriaRoutes = require("./categoriaRoutes");
// Sprint 2: a rota de /categorias entra aqui.

module.exports = router;
