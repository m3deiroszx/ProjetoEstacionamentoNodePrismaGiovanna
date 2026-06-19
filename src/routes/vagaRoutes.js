const express = require('express');
const router = express.Router();
const vagaController = require('../controllers/vagaController.js');

/**
 * @swagger
 * tags:
 *   name: Vagas
 *   description: Gerenciamento das vagas do estacionamento
 */

/**
 * @swagger
 * /api/vagas:
 *   post:
 *     summary: Cria uma nova vaga
 *     tags: [Vagas]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               numero:
 *                 type: string
 *                 example: "A1"
 *               tipo:
 *                 type: string
 *                 example: "carro"
 *     responses:
 *       201:
 *         description: Vaga criada com sucesso
 *       409:
 *         description: Já existe uma vaga com esse número
 */
router.post('/', vagaController.criarVaga);

/**
 * @swagger
 * /api/vagas:
 *   get:
 *     summary: Lista todas as vagas
 *     tags: [Vagas]
 *     responses:
 *       200:
 *         description: Lista de vagas retornada com sucesso
 */
router.get('/', vagaController.listarVagas);

/**
 * @swagger
 * /api/vagas/{id}:
 *   get:
 *     summary: Busca uma vaga pelo ID
 *     tags: [Vagas]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Vaga encontrada
 *       404:
 *         description: Vaga não encontrada
 */
router.get('/:id', vagaController.buscarVaga);

/**
 * @swagger
 * /api/vagas/{id}:
 *   put:
 *     summary: Atualiza uma vaga
 *     tags: [Vagas]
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
 *               numero:
 *                 type: string
 *               tipo:
 *                 type: string
 *               ocupada:
 *                 type: boolean
 *     responses:
 *       200:
 *         description: Vaga atualizada
 *       404:
 *         description: Vaga não encontrada
 */
router.put('/:id', vagaController.atualizarVaga);

/**
 * @swagger
 * /api/vagas/{id}:
 *   delete:
 *     summary: Remove uma vaga
 *     tags: [Vagas]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       204:
 *         description: Vaga removida com sucesso
 *       404:
 *         description: Vaga não encontrada
 */
router.delete('/:id', vagaController.excluirVaga);

module.exports = router;