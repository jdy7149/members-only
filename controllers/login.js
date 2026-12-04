const passport = require('../middlewares/passport');

function loginGet(req, res) {
  const error = req.session.messages?.at(-1);
  delete req.session.messages;
  res.render('login', { error });
}

const loginPost = passport.authenticate('local', {
  successRedirect: '/',
  failureRedirect: '/login',
  failureMessage: 'Incorrect username or password.',
});

module.exports = {
  loginGet,
  loginPost,
};
