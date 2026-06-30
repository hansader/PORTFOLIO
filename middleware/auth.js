// Simple session-based admin gate. No separate "user" collection is needed
// for a single-owner portfolio — credentials live in .env.

exports.requireAdmin = (req, res, next) => {
  if (req.session && req.session.isAdmin) {
    return next();
  }
  req.flash('error', 'Please log in to access the admin panel.');
  res.redirect('/admin/login');
};

exports.redirectIfAdmin = (req, res, next) => {
  if (req.session && req.session.isAdmin) {
    return res.redirect('/admin/dashboard');
  }
  next();
};
