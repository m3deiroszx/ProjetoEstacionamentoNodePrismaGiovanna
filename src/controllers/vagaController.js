const prisma = require('../config/prisma');

async function criarVaga(req, res) {
  try {
    const { numero, tipo } = req.body;

    if (!numero) {
      return res.status(400).json({ erro: 'O campo "numero" é obrigatório.' });
    }

    const vaga = await prisma.vaga.create({
      data: { numero, tipo },
    });

    return res.status(201).json(vaga);
  } catch (error) {
    if (error.code === 'P2002') {
      return res.status(409).json({ erro: 'Já existe uma vaga com esse número.' });
    }
    return res.status(500).json({ erro: 'Erro ao criar vaga.', detalhes: error.message });
  }
}

async function listarVagas(req, res) {
  try {
    const vagas = await prisma.vaga.findMany({
      orderBy: { numero: 'asc' },
    });
    return res.json(vagas);
  } catch (error) {
    return res.status(500).json({ erro: 'Erro ao listar vagas.', detalhes: error.message });
  }
}

async function buscarVaga(req, res) {
  try {
    const { id } = req.params;
    const vaga = await prisma.vaga.findUnique({
      where: { id: Number(id) },
      include: { estacionamentos: true },
    });

    if (!vaga) {
      return res.status(404).json({ erro: 'Vaga não encontrada.' });
    }

    return res.json(vaga);
  } catch (error) {
    return res.status(500).json({ erro: 'Erro ao buscar vaga.', detalhes: error.message });
  }
}

async function atualizarVaga(req, res) {
  try {
    const { id } = req.params;
    const { numero, tipo, ocupada } = req.body;

    const vaga = await prisma.vaga.update({
      where: { id: Number(id) },
      data: { numero, tipo, ocupada },
    });

    return res.json(vaga);
  } catch (error) {
    if (error.code === 'P2025') {
      return res.status(404).json({ erro: 'Vaga não encontrada.' });
    }
    return res.status(500).json({ erro: 'Erro ao atualizar vaga.', detalhes: error.message });
  }
}

async function excluirVaga(req, res) {
  try {
    const { id } = req.params;
    await prisma.vaga.delete({ where: { id: Number(id) } });
    return res.status(204).send();
  } catch (error) {
    if (error.code === 'P2025') {
      return res.status(404).json({ erro: 'Vaga não encontrada.' });
    }
    return res.status(500).json({ erro: 'Erro ao excluir vaga.', detalhes: error.message });
  }
}

module.exports = {
  criarVaga,
  listarVagas,
  buscarVaga,
  atualizarVaga,
  excluirVaga,
};