const { validationResult, matchedData } = require('express-validator');
const queries = require('../db/queries');
const { validateMessage } = require('../middlewares/validators');

// Safely retreive 'id' param from req
function retreiveIdFromReq(req) {
  const { id } = req.params;

  if (typeof id !== 'string' || !/^\d+$/.test(id)) {
    return null;
  }

  const messageId = Number(id);
  return messageId > 0 && messageId <= 2_147_483_647 ? messageId : null;
}

// READ
async function messageListGet(req, res) {
  const messages = await queries.getAllMessages();

  res.set('Cache-Control', 'private, no-store');
  return res.render('index', {
    messages,
  });
}

async function messageDetailGet(req, res) {
  const id = retreiveIdFromReq(req);

  if (id === null) {
    return res.status(400).send('Invalid message ID.');
  }

  const message = await queries.findMessageById(id);

  if (!message) {
    return res.status(404).send('Message not found.');
  }

  res.set('Cache-Control', 'private, no-store');
  return res.render('messageDetail', {
    message,
  });
}

// CREATE
function createMessageGet(req, res) {
  return res.render('messageForm', {
    message: {},
  });
}

const createMessagePost = [
  validateMessage,
  async (req, res) => {
    const errors = validationResult(req);
    
    if (!errors.isEmpty()) {
      return res.status(400).render('messageForm', {
        errors: errors.array(),
        message: {
          title: req.body?.title,
          content: req.body?.content,
        },
      });
    }
    
    const { title, content } = matchedData(req);
    
    await queries.createMessage(req.user.id, { title, content });
    return res.redirect('/');
  }
];

// DELETE
async function deleteMessagePost(req, res) {
  const id = retreiveIdFromReq(req);

  if (id === null) {
    return res.status(400).send('Invalid message ID.');
  }

  const deleted = await queries.deleteMessageById(id);

  if (!deleted) {
    return res.status(404).send('Message not found.');
  }

  return res.redirect('/');
}

module.exports = {
  messageListGet,
  createMessageGet,
  createMessagePost,
  messageDetailGet,
  deleteMessagePost,
};
