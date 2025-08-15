// src/helpers/hateoas.js

// Transforma una lista de joyas en una estructura HATEOAS básica
export function toHateoasList(items) {
    return {
      total: items.length,
      results: items.map((j) => ({
        name: j.nombre,
        href: `/joyas/${j.id}`,
      })),
    };
  }
  