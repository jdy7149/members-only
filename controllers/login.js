const passport = require('../middlewares/passport');

function loginGet(req, res) {
  res.render('login');
}

const loginPost = passport.authenticate('local', {
  successRedirect: '/',
  failureRedirect: '/login',
  failureMessage: true,
});

module.exports = {
  loginGet,
  loginPost,
};
