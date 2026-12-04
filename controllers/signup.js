const queries = require('../db/queries');
const bcrypt = require('bcryptjs');
const { validationResult, matchedData } = require('express-validator');
const { validateSignup } = require('../middlewares/validators');

function signupGet(req, res) {
  res.render('signup');
}

const signupPost = [
  validateSignup,
  async (req, res) => {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
      return res.status(400).render('signup', { errors: errors.array() });
    }

    const { username, firstName, lastName, password } = matchedData(req);

    const passwordHash = await bcrypt.hash(password, 10);

    const user = await queries.createUser({
      username,
      passwordHash,
      firstName,
      lastName,
    });

    if (!user) {
      return res
        .status(409)
        .render('signup', {
          errors: [{ msg: 'The username is already taken.' }],
        });
    }

    res.redirect('/login');
  },
];

module.exports = { signupGet, signupPost };
