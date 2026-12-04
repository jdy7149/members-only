const { Router } = require('express');
const { messageListGet } = require('../controllers/message');
const { logoutPost } = require('../controllers/login');

const router = Router();

router.get('/', messageListGet);
router.post('/logout', logoutPost);

module.exports = router;
