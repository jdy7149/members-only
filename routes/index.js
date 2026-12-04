const { Router } = require('express');
const { messageListGet } = require('../controllers/message');

const router = Router();

router.get('/', messageListGet);

module.exports = router;
