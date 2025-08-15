// src/routes/joyas.js
import { Router } from 'express';
import { pool } from '../db.js';
import { parseOrderBy, buildPagination, buildFilters } from '../helpers/sql.js';
import { toHateoasList } from '../helpers/hateoas.js';

const router = Router();

/**
 * GET /joyas
 * Query: limits, page, order_by (ej: stock_ASC)
 * Devuelve listado con paginación, orden y estructura HATEOAS
 */
router.get('/', async (req, res) => {
  try {
    const { limits, page, order_by } = req.query;

    // Orden y paginación saneados
    const { field, dir } = parseOrderBy(order_by);
    const { limit, offset, page: p } = buildPagination(limits, page);

    // Total de registros
    const { rows: [{ total }] } = await pool.query(
      'SELECT COUNT(*)::int AS total FROM inventario'
    );
    const totalPaginas = Math.max(1, Math.ceil(total / limit));

    // Página de datos (ORDER BY validado por whitelist)
    const { rows: items } = await pool.query(
      `SELECT * FROM inventario ORDER BY ${field} ${dir} LIMIT $1 OFFSET $2`,
      [limit, offset]
    );

    // Links HATEOAS de paginación
    const base = '/joyas';
    const qp = (q) => {
      const s = new URLSearchParams({
        limits: String(limit),
        page: String(q),
        order_by: `${field}_${dir}`,
      });
      return `${base}?${s.toString()}`;
    };

    return res.json({
      totalJoyas: total,
      totalPaginas,
      page: p,
      limits: limit,
      order_by: `${field}_${dir}`,
      links: {
        self: qp(p),
        next: p < totalPaginas ? qp(p + 1) : null,
        prev: p > 1 ? qp(p - 1) : null,
      },
      data: items,
      _embedded: toHateoasList(items),
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: 'Error al obtener joyas' });
  }
});

/**
 * GET /joyas/filtros
 * Query: precio_min, precio_max, categoria, metal
 * Consulta **parametrizada** para evitar SQL Injection
 */
router.get('/filtros', async (req, res) => {
  try {
    const { where, values } = buildFilters(req.query);
    const sql = `SELECT * FROM inventario ${where} ORDER BY id ASC`;
    const { rows } = await pool.query(sql, values);
    return res.json(rows);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: 'Error al filtrar joyas' });
  }
});

export default router;
