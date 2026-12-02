const { Router } = require('express');
const { signupGet, signupPost } = require('../controllers/signup');

const router = Router();

router.route('/').get(signupGet).post(signupPost);

module.exports = router;
