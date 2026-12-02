const express = require("express");
const categoriaController = require("../controllers/categoriaController");
const validarId = require("../middlewares/validarId");

const router = express.Router();

router.get("/", categoriaController.listarCategorias);
router.get("/:id", validarId, categoriaController.buscarCategoriaPorId);
router.post("/", categoriaController.criarCategoria);
router.put("/:id", validarId, categoriaController.atualizar);
router.patch("/:id", validarId, categoriaController.atualizarParcial);
router.delete("/:id", validarId, categoriaController.deletarCategoria);

module.exports = router;