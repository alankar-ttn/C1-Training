require('dotenv').config({ path: require('path').resolve(__dirname, '../../.env') });

const express = require('express');
const cors = require('cors');
const ticketRoutes = require('../routes/tickets');
const userRoutes = require('../routes/users');
const { errorHandler } = require('../middleware/errorHandler');

const app = express();

app.use(cors());
app.use(express.json());

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', message: 'Support Ticket API is running' });
});

app.use('/api/tickets', ticketRoutes);
app.use('/api/users', userRoutes);
app.use(errorHandler);

module.exports = app;
