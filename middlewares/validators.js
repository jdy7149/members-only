const { body, param } = require('express-validator');

function validateName(field, label) {
  return body(field)
    .trim()
    .notEmpty()
    .withMessage(`${label} is required.`)
    .bail()
    .isLength({ max: 100 })
    .withMessage(`${label} must be at most 100 characters.`);
}

const validateSignup = [
  body('username')
    .trim()
    .notEmpty()
    .withMessage('Username is required.')
    .bail()
    .isLength({ min: 4, max: 24 })
    .withMessage('Username must be 4 to 24 characters long.')
    .bail()
    .isAlphanumeric()
    .withMessage('Username may contain only letters and numbers.'),
  validateName('firstName', 'First name'),
  validateName('lastName', 'Last name'),
  body('password')
    .notEmpty()
    .withMessage('Password is required.')
    .bail()
    .isString()
    .withMessage('Enter a single password.')
    .bail()
    .isByteLength({ max: 72 })
    .withMessage('Password must be at most 72 UTF-8 bytes.')
    .bail()
    .custom((value) => [...value].length >= 15)
    .withMessage('Password must be at least 15 characters long.')
    .hide(),
  body('passwordConfirmation')
    .notEmpty()
    .withMessage('Confirm your password.')
    .bail()
    .custom((value, { req }) => value === req.body.password)
    .withMessage('Passwords must match.')
    .hide(),
];

const validateMessage = [
  param('id')
    .optional()
    .isInt(),
  body('title')
    .isString()
    .withMessage('Enter a single title.')
    .bail()
    .trim()
    .notEmpty()
    .withMessage('Title is required.')
    .isLength({ max: 255 })
    .withMessage('Title must be at most 255 characters.'),
  body('content')
    .isString()
    .withMessage('Enter a single message.')
    .bail()
    .trim()
    .notEmpty()
    .withMessage('Message content is required.'),
];

module.exports = { validateSignup, validateMessage };
