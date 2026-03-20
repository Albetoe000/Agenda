require('dotenv').config();
const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

const eventosRoutes = require('./routes/eventos');

app.use('/eventos', eventosRoutes);

app.get('/', (req, res) => {
  res.send('API funcionando');
});

app.listen(process.env.PORT, () => {
  console.log(`Servidor en puerto ${process.env.PORT}`);
});