require('dotenv').config();

const express = require('express');
const cors = require('cors');
const knex = require('knex');
const knexConfig = require('./knexfile');
const inventory = require('./routes/inventory');

const app = express();
const db = knex(knexConfig[process.env.NODE_ENV || 'development']);

app.use(cors({ origin: process.env.FRONTEND_URL || 'http://localhost:3000' }));
app.use(express.json());
app.use('/api/inventory', inventory(db));

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
