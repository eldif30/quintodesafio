// src/middlewares/logger.js

// Middleware para registrar información de cada request
export const logger = (req, _res, next) => {
    const fecha = new Date().toISOString();
    console.log(`[${fecha}] ${req.method} ${req.originalUrl}`, { query: req.query });
    next();
  };
  