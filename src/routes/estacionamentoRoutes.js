const express = require('express');
const router = express.Router();
const estacionamentoController = require('../controllers/estacionamentoController.js');

/**
 * @swagger
 * tags:
 *   name: Estacionamentos
 *   description: Controle de entrada e saída de veículos
 */

/**
 * @swagger
 * /api/estacionamentos/entrada:
 *   post:
 *     summary: Registra a entrada de um veículo, ocupando uma vaga
 *     tags: [Estacionamentos]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               placa:
 *                 type: string
 *                 example: "ABC1234"
 *               modelo:
 *                 type: string
 *                 example: "Onix"
 *               cor:
 *                 type: string
 *                 example: "Branco"
 *               tipo:
 *                 type: string
 *                 example: "carro"
 *               vagaId:
 *                 type: integer
 *                 example: 1
 *     responses:
 *       201:
 *         description: Entrada registrada com sucesso
 *       404:
 *         description: Vaga não encontrada
 *       409:
 *         description: Vaga já está ocupada
 */
router.post('/entrada', estacionamentoController.registrarEntrada);

/**
 * @swagger
 * /api/estacionamentos/{id}/saida:
 *   patch:
 *     summary: Registra a saída de um veículo, calcula o valor e libera a vaga
 *     tags: [Estacionamentos]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID do registro de estacionamento (ticket)
 *     responses:
 *       200:
 *         description: Saída registrada com sucesso
 *       404:
 *         description: Registro não encontrado
 *       409:
 *         description: Esse veículo já registrou saída
 */
router.patch('/:id/saida', estacionamentoController.registrarSaida);

/**
 * @swagger
 * /api/estacionamentos:
 *   get:
 *     summary: Lista os registros de estacionamento
 *     tags: [Estacionamentos]
 *     parameters:
 *       - in: query
 *         name: ativo
 *         schema:
 *           type: string
 *           enum: [true, false]
 *         description: Filtra veículos que ainda estão (true) ou não estão (false) estacionados
 *     responses:
 *       200:
 *         description: Lista retornada com sucesso
 */
router.get('/', estacionamentoController.listarEstacionamentos);

/**
 * @swagger
 * /api/estacionamentos/{id}:
 *   get:
 *     summary: Busca um registro de estacionamento pelo ID
 *     tags: [Estacionamentos]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Registro encontrado
 *       404:
 *         description: Registro não encontrado
 */
router.get('/:id', estacionamentoController.buscarEstacionamento);

module.exports = router;