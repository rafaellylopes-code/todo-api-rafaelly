// CONTROLLER: recebe da rota, chama o service e devolve a resposta.

const categoriaService = require("../services/categoriaService");

async function listar(req, res) {
const categorias = await categoriaService.listarCategorias(req.query);
res.status(200).json(tarefas); }

async function buscarPorId(req, res) {
const categorias = await categoriaService.buscarCategoriaPorId(req.params.id);
if (!tarefa) {
res.status(404).json({ erro: "Categoria nao encontrada" });
return;
}
res.status(200).json(categoria);
}
async function criar(req, res) {
  const erro = categoriaService.validarCategoria(req.body, true);
  if (erro) {
    res.status(400).json({ erro: erro });
    return;
  }

  const novaCategoria = await categoriaService.criarCategoria(req.body);
  res.status(201).json(novaTarefa);
}
async function atualizar(req, res) {
  const erro = tarefaService.validarCategoria(req.body, true);
  if (erro) {
    res.status(400).json({ erro: erro });
    return;
  }

  const tarefa = await categoriaService.atualizarCategoria(req.params.id, req.body);
  if (!tarefa) return res.status(404).json({ erro: "Categoria não encontrada" });
  res.status(200).json(categoria);
}

async function atualizarParcial(req, res) {
  const erro = categoriaService.validarCategoria(req.body, false);
  if (erro) {
    res.status(400).json({ erro: erro });
    return;
  }

  const tarefa = await tarefaService.atualizarParcialCategoria(req.params.id, req.body);
  if (!tarefa) return res.status(404).json({ erro: "Categoria não encontrada" });
  res.status(200).json(categoria);
}
async function deletar(req, res) {
  const apagou = await categoriaService.deletarCategoria(req.params.id);
  if (!apagou) return res.status(404).json({ erro: "Categoria não encontrada" });
  res.status(204).send();
}
module.exports = {
  listar,
  buscarPorId,
  criar,
  atualizar,
  atualizarParcial,
  deletar
};



