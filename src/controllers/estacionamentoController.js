const prisma = require('../config/prisma');

const VALOR_POR_HORA = 8.0;

async function registrarEntrada(req, res) {
  try {
    const { placa, modelo, cor, tipo, vagaId } = req.body;

    if (!placa || !vagaId) {
      return res.status(400).json({ erro: 'Os campos "placa" e "vagaId" são obrigatórios.' });
    }

    const resultado = await prisma.$transaction(async (tx) => {
      const vaga = await tx.vaga.findUnique({ where: { id: Number(vagaId) } });

      if (!vaga) {
        throw { status: 404, mensagem: 'Vaga não encontrada.' };
      }
      if (vaga.ocupada) {
        throw { status: 409, mensagem: 'Vaga já está ocupada.' };
      }

      const veiculo = await tx.veiculo.upsert({
        where: { placa },
        update: { modelo, cor, tipo },
        create: { placa, modelo, cor, tipo },
      });

      const estacionamento = await tx.estacionamento.create({
        data: {
          veiculoId: veiculo.id,
          vagaId: vaga.id,
        },
      });

      await tx.vaga.update({
        where: { id: vaga.id },
        data: { ocupada: true },
      });

      return { veiculo, estacionamento };
    });

    return res.status(201).json(resultado);
  } catch (error) {
    if (error.status) {
      return res.status(error.status).json({ erro: error.mensagem });
    }
    return res.status(500).json({ erro: 'Erro ao registrar entrada.', detalhes: error.message });
  }
}

async function registrarSaida(req, res) {
  try {
    const { id } = req.params;

    const resultado = await prisma.$transaction(async (tx) => {
      const ticket = await tx.estacionamento.findUnique({
        where: { id: Number(id) },
        include: { vaga: true },
      });

      if (!ticket) {
        throw { status: 404, mensagem: 'Registro de estacionamento não encontrado.' };
      }
      if (ticket.saida) {
        throw { status: 409, mensagem: 'Esse veículo já registrou saída.' };
      }

      const saida = new Date();
      const entrada = new Date(ticket.entrada);
      const horas = Math.max(1, Math.ceil((saida - entrada) / (1000 * 60 * 60)));
      const valor = horas * VALOR_POR_HORA;

      const ticketAtualizado = await tx.estacionamento.update({
        where: { id: ticket.id },
        data: { saida, valor },
      });

      await tx.vaga.update({
        where: { id: ticket.vagaId },
        data: { ocupada: false },
      });

      return { ...ticketAtualizado, horasCobradas: horas };
    });

    return res.json(resultado);
  } catch (error) {
    if (error.status) {
      return res.status(error.status).json({ erro: error.mensagem });
    }
    return res.status(500).json({ erro: 'Erro ao registrar saída.', detalhes: error.message });
  }
}

async function listarEstacionamentos(req, res) {
  try {
    const { ativo } = req.query;

    const where = {};
    if (ativo === 'true') where.saida = null;
    if (ativo === 'false') where.saida = { not: null };

    const tickets = await prisma.estacionamento.findMany({
      where,
      include: { veiculo: true, vaga: true },
      orderBy: { entrada: 'desc' },
    });

    return res.json(tickets);
  } catch (error) {
    return res.status(500).json({ erro: 'Erro ao listar registros.', detalhes: error.message });
  }
}

async function buscarEstacionamento(req, res) {
  try {
    const { id } = req.params;
    const ticket = await prisma.estacionamento.findUnique({
      where: { id: Number(id) },
      include: { veiculo: true, vaga: true },
    });

    if (!ticket) {
      return res.status(404).json({ erro: 'Registro não encontrado.' });
    }

    return res.json(ticket);
  } catch (error) {
    return res.status(500).json({ erro: 'Erro ao buscar registro.', detalhes: error.message });
  }
}

module.exports = {
  registrarEntrada,
  registrarSaida,
  listarEstacionamentos,
  buscarEstacionamento,
};