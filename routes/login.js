const { Router } = require('express');
const { loginGet, loginPost } = require('../controllers/login');

const router = Router();

router.route('/').get(loginGet).post(loginPost);

module.exports = router;
