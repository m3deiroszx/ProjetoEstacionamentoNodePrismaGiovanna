const express = require('express');
const router = express.Router();
const veiculoController = require('../controllers/veiculoController.js');

/**
 * @swagger
 * tags:
 *   name: Veículos
 *   description: Gerenciamento de veículos cadastrados
 */

/**
 * @swagger
 * /api/veiculos:
 *   post:
 *     summary: Cria um novo veículo
 *     tags: [Veículos]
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
 *     responses:
 *       201:
 *         description: Veículo criado com sucesso
 *       409:
 *         description: Já existe um veículo com essa placa
 */
router.post('/', veiculoController.criarVeiculo);

/**
 * @swagger
 * /api/veiculos:
 *   get:
 *     summary: Lista todos os veículos
 *     tags: [Veículos]
 *     responses:
 *       200:
 *         description: Lista de veículos retornada com sucesso
 */
router.get('/', veiculoController.listarVeiculos);

/**
 * @swagger
 * /api/veiculos/{id}:
 *   get:
 *     summary: Busca um veículo pelo ID
 *     tags: [Veículos]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Veículo encontrado
 *       404:
 *         description: Veículo não encontrado
 */
router.get('/:id', veiculoController.buscarVeiculo);

/**
 * @swagger
 * /api/veiculos/{id}:
 *   put:
 *     summary: Atualiza um veículo
 *     tags: [Veículos]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     requestBody:
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               placa:
 *                 type: string
 *               modelo:
 *                 type: string
 *               cor:
 *                 type: string
 *               tipo:
 *                 type: string
 *     responses:
 *       200:
 *         description: Veículo atualizado
 *       404:
 *         description: Veículo não encontrado
 */
router.put('/:id', veiculoController.atualizarVeiculo);

/**
 * @swagger
 * /api/veiculos/{id}:
 *   delete:
 *     summary: Remove um veículo
 *     tags: [Veículos]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       204:
 *         description: Veículo removido com sucesso
 *       404:
 *         description: Veículo não encontrado
 */
router.delete('/:id', veiculoController.excluirVeiculo);

module.exports = router;