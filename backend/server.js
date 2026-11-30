require('dotenv').config();
const express = require('express');
const cors = require('cors');
const authRoutes = require('./router/authRoute');
const userRoutes = require('./router/userRoute');
const db = require('./utils/db');

const app = express();
app.use(cors({ origin: process.env.CLIENT_ORIGIN || 'http://localhost:4200' }));
app.use(express.json({ limit: '10kb' }));
app.get('/', (_req, res) => res.json({ message: 'University Lab Equipment Booking System API is running' }));
app.get('/api/health', async (_req, res) => {
  try { await db.query('SELECT 1'); res.json({ status: 'ok', database: 'connected' }); }
  catch (_error) { res.status(503).json({ status: 'error', database: 'disconnected' }); }
});
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use((req, res) => res.status(404).json({ message: `Route ${req.method} ${req.originalUrl} not found` }));
app.use((err, _req, res, _next) => {
  console.error(err);
  res.status(err.status || 500).json({ message: err.status ? err.message : 'Internal server error' });
});

const PORT = Number(process.env.PORT || 3000);
async function start() {
  try {
    await db.query('SELECT 1');
    console.log('MySQL connected');
  } catch (error) {
    console.error('MySQL connection failed:', error.message);
    process.exit(1);
  }
  app.listen(PORT, () => console.log(`API listening at http://localhost:${PORT}`));
}
if (require.main === module) start();
module.exports = app;
