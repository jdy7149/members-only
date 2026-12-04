const { Router } = require('express');
const messageController = require('../controllers/message');
const { requireAuth, requireAdmin } = require('../middlewares/auth');

const router = new Router();

// Create
router.get('/create', requireAuth, messageController.createMessageGet);
router.post('/create', requireAuth, messageController.createMessagePost);

// Read
router.get('/:id', messageController.messageDetailGet);

// Update and delete
router.post('/:id/delete', requireAuth, requireAdmin, messageController.deleteMessagePost);

module.exports = router;
