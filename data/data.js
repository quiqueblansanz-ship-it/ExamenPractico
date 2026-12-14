// Acceso a los datos de marca/tienda desde club.json (HU8)
const fs = require('fs');
const path = require('path');

const RUTA_CLUB = path.join(__dirname, 'club.json');

function obtenerDatos() {
  const contenido = fs.readFileSync(RUTA_CLUB, 'utf-8');
  return JSON.parse(contenido);
}

function obtenerCabecera() {
  const { nombre, slogan, logo } = obtenerDatos();
  return { nombre, slogan, logo };
}

function obtenerSobreNosotros() {
  return obtenerDatos();
}

module.exports = {
  obtenerDatos,
  obtenerCabecera,
  obtenerSobreNosotros
};