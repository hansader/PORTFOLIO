// @desc    Show login form
// @route   GET /admin/login
exports.getLoginForm = (req, res) => {
  res.render('admin/login', {
    title: 'Admin Login',
    layout: false,
    error: req.flash('error'),
  });
};

// @desc    Handle login submission
// @route   POST /admin/login
exports.postLogin = (req, res) => {
  const { username, password } = req.body;
  const validUser = username === process.env.ADMIN_USERNAME;
  const validPass = password === process.env.ADMIN_PASSWORD;

  if (validUser && validPass) {
    req.session.isAdmin = true;
    req.flash('success', 'Welcome back!');
    return res.redirect('/admin/dashboard');
  }

  req.flash('error', 'Invalid username or password.');
  res.redirect('/admin/login');
};

// @desc    Log out
// @route   POST /admin/logout
exports.logout = (req, res) => {
  req.session.destroy(() => {
    res.redirect('/admin/login');
  });
};
