// Acceso síncrono a productos.json y consultas del catálogo de camisetas
const fs = require('fs');
const path = require('path');

const ruta = path.join(__dirname, 'productos.json');

function leer() {
  if (!fs.existsSync(ruta)) {
    return [];
  }
  return JSON.parse(fs.readFileSync(ruta, 'utf-8'));
}

function guardar(datos) {
  fs.writeFileSync(ruta, JSON.stringify(datos, null, 2), 'utf-8');
}

// Todas las camisetas
function getAll() {
  return leer();
}

// Camiseta por id numérico
function getById(id) {
  return leer().find(item => item.id === Number(id)) || null;
}

// Camisetas en oferta (HU1)
function getEnOferta() {
  return leer().filter(item => item.oferta === true);
}

// Valores únicos de un campo (Set)
function getDistinct(campo) {
  return new Set(leer().map(item => item[campo]));
}

// Camisetas filtradas por estilo (HU2)
function getByEstilo(estilo) {
  const estiloNormalizado = String(estilo || '').toLowerCase();
  return leer().filter(item => String(item.estilo).toLowerCase() === estiloNormalizado);
}

// Colores disponibles dentro de un estilo concreto (HU3)
function getColoresPorEstilo(estilo) {
  const camisetasEstilo = getByEstilo(estilo);
  return new Set(camisetasEstilo.map(item => item.color));
}

// Eliminar camiseta por id (HU13 - HU15)
function remove(id) {
  const datos = leer();
  const filtrados = datos.filter(item => item.id !== Number(id));
  if (filtrados.length === datos.length) {
    return false;
  }
  guardar(filtrados);
  return true;
}

module.exports = {
  getAll,
  getById,
  getEnOferta,
  getDistinct,
  getByEstilo,
  getColoresPorEstilo,
  remove
};