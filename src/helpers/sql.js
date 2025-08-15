// src/helpers/sql.js

// Campos y direcciones permitidas para evitar SQL Injection en ORDER BY
const FIELDS = ['id', 'nombre', 'categoria', 'metal', 'precio', 'stock'];
const DIRS = ['ASC', 'DESC'];

// Función para parsear y validar el parámetro order_by (ej: "stock_ASC")
export function parseOrderBy(order_by = 'id_ASC') {
  const [field, dir] = String(order_by).split('_');
  return {
    field: FIELDS.includes(field) ? field : 'id',
    dir: DIRS.includes(dir) ? dir : 'ASC'
  };
}

// Función para manejar paginación
export function buildPagination(limits = 10, page = 1) {
  let limit = Number(limits);
  if (!Number.isInteger(limit) || limit <= 0) limit = 10;

  let p = Number(page);
  if (!Number.isInteger(p) || p <= 0) p = 1;

  return { limit, page: p, offset: (p - 1) * limit };
}

// Función para armar WHERE dinámico con parámetros para evitar SQL Injection
export function buildFilters({ precio_min, precio_max, categoria, metal }) {
  const clauses = [];
  const values = [];

  const add = (sql, val) => {
    values.push(val);
    clauses.push(`${sql} $${values.length}`);
  };

  if (precio_min !== undefined) add('precio >=', Number(precio_min));
  if (precio_max !== undefined) add('precio <=', Number(precio_max));
  if (categoria) add('categoria =', String(categoria));
  if (metal) add('metal =', String(metal));

  return {
    where: clauses.length ? `WHERE ${clauses.join(' AND ')}` : '',
    values
  };
}
