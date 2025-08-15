// src/db.js
import pg from 'pg';
import 'dotenv/config';

const { Pool } = pg;

// Pool de conexión a PostgreSQL
export const pool = new Pool({
  host: process.env.PGHOST,
  port: process.env.PGPORT,
  user: process.env.PGUSER,
  password: process.env.PGPASSWORD,
  database: process.env.PGDATABASE,
  allowExitOnIdle: true, // para que cierre cuando no haya consultas activas
});
