const express = require('express');
const app = express();
app.use(express.json());

const pointsRoutes = require('./routes/points');
const disposalRoutes = require('./routes/disposals');

app.use('/points', pointsRoutes);
app.use('/disposals', disposalRoutes);

app.listen(3000, () => console.log('Servidor rodando na porta 3000'));
