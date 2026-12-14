// Middleware de autenticación para proteger acciones del administrador (HU15)
function requerirAdmin(req, res, next) {
    if (req.session && req.session.admin === true) {
      return next();
    }
    return res.status(401).redirect('/login');
  }
  
  module.exports = requerirAdmin;