// Configuración principal de Express, sesión y variables compartidas para las vistas
const express = require('express');
const path = require('path');
const session = require('express-session');
const productos = require('./data/productos');
const datosTienda = require('./data/data');

const app = express();

// Motor de plantillas EJS
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');

// Lectura de formularios y ficheros estáticos
app.use(express.urlencoded({ extended: false }));
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Sesión para mantener al administrador autenticado
app.use(session({
  secret: 'tienda-camisetas-secreto',
  resave: false,
  saveUninitialized: false
}));

// Variables disponibles en todas las plantillas EJS
app.use(function (req, res, next) {
  res.locals.session = req.session;
  res.locals.estilosMenu = productos.getDistinct('estilo');
  res.locals.tienda = datosTienda.obtenerCabecera();
  next();
});

const indexRouter = require('./routes/index');
app.use('/', indexRouter);

// Manejador de rutas no encontradas (404)
app.use(function (req, res, next) {
  res.status(404).render('error', {
    tituloError: 'Página no encontrada',
    mensaje: 'La ruta solicitada no existe en la tienda.'
  });
});

// Manejador general de errores
app.use(function (err, req, res, next) {
  res.status(err.status || 500).render('error', {
    tituloError: 'Error del servidor',
    mensaje: err.message || 'Ha ocurrido un error inesperado.'
  });
});

module.exports = app;