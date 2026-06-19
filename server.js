require('dotenv').config();

const express = require('express');
const cors = require('cors');
const swaggerUi = require('swagger-ui-express');
const swaggerSpec = require('./src/swagger');

const vagaRoutes = require('./src/routes/vagaRoutes.js');
const veiculoRoutes = require('./src/routes/veiculoRoutes.js');
const estacionamentoRoutes = require('./src/routes/estacionamentoRoutes.js');

const app = express();

app.use(cors());
app.use(express.json());

app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

app.get('/', (req, res) => {
  res.json({ mensagem: 'API de Estacionamento rodando 🚗' });
});

app.use('/api/vagas', vagaRoutes);
app.use('/api/veiculos', veiculoRoutes);
app.use('/api/estacionamentos', estacionamentoRoutes);

app.use((req, res) => {
  res.status(404).json({ erro: 'Rota não encontrada.' });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
  console.log(`Documentação em http://localhost:${PORT}/api-docs`);
});