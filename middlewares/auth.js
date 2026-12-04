function requireAuth(req, res, next) {
  if (!req.isAuthenticated()) {
    return res.redirect('/login');
  }

  next();
}

function requireAdmin(req, res, next) {
  if (!req.user?.isAdmin) {
    return res.status(403).send('Only admins can delete messages.');
  }

  next();
}

module.exports = {
  requireAuth,
  requireAdmin,
};
