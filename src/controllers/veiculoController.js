const prisma = require('../config/prisma');

async function criarVeiculo(req, res) {
  try {
    const { placa, modelo, cor, tipo } = req.body;

    if (!placa) {
      return res.status(400).json({ erro: 'O campo "placa" é obrigatório.' });
    }

    const veiculo = await prisma.veiculo.create({
      data: { placa, modelo, cor, tipo },
    });

    return res.status(201).json(veiculo);
  } catch (error) {
    if (error.code === 'P2002') {
      return res.status(409).json({ erro: 'Já existe um veículo com essa placa.' });
    }
    return res.status(500).json({ erro: 'Erro ao criar veículo.', detalhes: error.message });
  }
}

async function listarVeiculos(req, res) {
  try {
    const veiculos = await prisma.veiculo.findMany({
      orderBy: { criadoEm: 'desc' },
    });
    return res.json(veiculos);
  } catch (error) {
    return res.status(500).json({ erro: 'Erro ao listar veículos.', detalhes: error.message });
  }
}

async function buscarVeiculo(req, res) {
  try {
    const { id } = req.params;
    const veiculo = await prisma.veiculo.findUnique({
      where: { id: Number(id) },
      include: { estacionamentos: true },
    });

    if (!veiculo) {
      return res.status(404).json({ erro: 'Veículo não encontrado.' });
    }

    return res.json(veiculo);
  } catch (error) {
    return res.status(500).json({ erro: 'Erro ao buscar veículo.', detalhes: error.message });
  }
}

async function atualizarVeiculo(req, res) {
  try {
    const { id } = req.params;
    const { placa, modelo, cor, tipo } = req.body;

    const veiculo = await prisma.veiculo.update({
      where: { id: Number(id) },
      data: { placa, modelo, cor, tipo },
    });

    return res.json(veiculo);
  } catch (error) {
    if (error.code === 'P2025') {
      return res.status(404).json({ erro: 'Veículo não encontrado.' });
    }
    return res.status(500).json({ erro: 'Erro ao atualizar veículo.', detalhes: error.message });
  }
}

async function excluirVeiculo(req, res) {
  try {
    const { id } = req.params;
    await prisma.veiculo.delete({ where: { id: Number(id) } });
    return res.status(204).send();
  } catch (error) {
    if (error.code === 'P2025') {
      return res.status(404).json({ erro: 'Veículo não encontrado.' });
    }
    return res.status(500).json({ erro: 'Erro ao excluir veículo.', detalhes: error.message });
  }
}

module.exports = {
  criarVeiculo,
  listarVeiculos,
  buscarVeiculo,
  atualizarVeiculo,
  excluirVeiculo,
};