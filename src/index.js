// src/index.js
import express from 'express';
import morgan from 'morgan';
import 'dotenv/config';

import { logger } from './middlewares/logger.js';
import joyasRouter from './routes/joyas.js';

const app = express();

// Middlewares base
app.use(express.json());
app.use(morgan('dev'));   // logs HTTP
app.use(logger);          // reporte por ruta (requerimiento del desafío)

// Rutas
app.use('/joyas', joyasRouter);

// 404 por defecto
app.use('*', (_req, res) => res.status(404).send('Esta ruta no existe'));

// Arranque
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`API lista en http://localhost:${PORT}`);
});
