// Rutas públicas, autenticación y borrado protegido de camisetas
const express = require('express');
const router = express.Router();
const productos = require('../data/productos');
const datosTienda = require('../data/data');
const requerirAdmin = require('../middleware/auth');

const ADMIN_USUARIO = 'admin';
const ADMIN_CONTRASENA = 'admin';

// HU1: Página de inicio con camisetas en oferta
router.get('/', function (req, res) {
  const ofertas = productos.getEnOferta();
  res.render('index', {
    tituloPagina: 'Inicio · Ofertas',
    camisetas: ofertas
  });
});

// HU2, HU3 y HU9: Listado de camisetas por estilo con colores disponibles
router.get('/estilos/:estilo', function (req, res) {
  const estiloParam = req.params.estilo;
  const camisetas = productos.getByEstilo(estiloParam);

  if (camisetas.length === 0) {
    return res.status(404).render('error', {
      tituloError: 'Estilo no encontrado',
      mensaje: 'No existe el estilo "' + estiloParam + '" o no tiene camisetas disponibles.'
    });
  }

  const colores = Array.from(productos.getColoresPorEstilo(estiloParam));
  return res.render('estilo', {
    tituloPagina: 'Estilo ' + estiloParam,
    estilo: estiloParam,
    camisetas: camisetas,
    colores: colores
  });
});

// HU4, HU5, HU6, HU7, HU9 y HU13: Ficha detallada de camiseta
router.get('/camisetas/:id', function (req, res) {
  const id = Number(req.params.id);
  const camiseta = Number.isInteger(id) ? productos.getById(id) : null;

  if (!camiseta) {
    return res.status(404).render('error', {
      tituloError: 'Camiseta no encontrada',
      mensaje: 'La camiseta solicitada no existe o fue retirada del catálogo.'
    });
  }

  return res.render('camiseta', {
    tituloPagina: camiseta.nombre,
    camiseta: camiseta
  });
});

// HU8: Página sobre nosotros
router.get('/sobre-nosotros', function (req, res) {
  const info = datosTienda.obtenerSobreNosotros();
  res.render('sobre-nosotros', {
    tituloPagina: 'Sobre nosotros',
    info: info
  });
});

// HU10: Formulario de inicio de sesión
router.get('/login', function (req, res) {
  res.render('login', {
    tituloPagina: 'Iniciar sesión',
    errorLogin: null
  });
});

// HU10 y HU11: Validación de credenciales y aviso de error
router.post('/login', function (req, res) {
  const usuario = (req.body.usuario || '').trim();
  const contrasena = req.body.contrasena || '';

  if (usuario === ADMIN_USUARIO && contrasena === ADMIN_CONTRASENA) {
    req.session.admin = true;
    req.session.usuarioAdmin = usuario;
    return res.redirect('/');
  }

  return res.status(401).render('login', {
    tituloPagina: 'Iniciar sesión',
    errorLogin: 'Usuario o contraseña incorrectos. Inténtalo de nuevo.'
  });
});

// HU12: Cerrar sesión desde el menú
router.get('/logout', function (req, res) {
  req.session.destroy(function () {
    res.redirect('/');
  });
});

// HU13, HU14 y HU15: Eliminar camiseta solo si hay sesión de administrador y volver a inicio
router.post('/camisetas/:id/borrar', requerirAdmin, function (req, res) {
  const id = Number(req.params.id);
  const eliminada = Number.isInteger(id) ? productos.remove(id) : false;

  if (!eliminada) {
    return res.status(404).render('error', {
      tituloError: 'No se pudo eliminar',
      mensaje: 'No se encontró la camiseta indicada para eliminar.'
    });
  }

  return res.redirect('/');
});

module.exports = router;