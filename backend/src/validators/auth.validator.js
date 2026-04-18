import { body, validationResult } from 'express-validator'

export const validate = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  next();
};


export const registerValidator = [
  body('username')
    .notEmpty()
    .withMessage('Username is required')
    .trim()
    .isLength({ min: 3, max: 20 })
    .withMessage('Username must be 3-20 characters long')
    .matches(/^[a-zA-Z0-9._-]+$/i)
    .withMessage('Username can only contain alphanumeric characters, dots, underscores, and hyphens')
    .escape()
    .toLowerCase(),

  body('email')
    .notEmpty()
    .withMessage('Email is required')
    .trim()
    .isEmail()
    .withMessage('Please provide a valid email address')
    .custom((value) => {
      const tempDomains = ['temp-mail.org', 'guerrillamail.com', '10minutemail.com'];
      return !tempDomains.some(domain => value.endsWith(domain));
    })
    .withMessage('Temporary email domains are not allowed')
    .normalizeEmail(),

  body('password')
    .notEmpty()
    .withMessage('Password is required')
    .isLength({ min: 8, max: 128 })
    .withMessage('Password must be 8-128 characters long')
    .matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*])[A-Za-z\d!@#$%^&*]{8,}$/)
    .withMessage('Password must contain at least one lowercase letter, one uppercase letter, one number, and one special character (!@#$%^&*)'),

  body('confirmPassword')
    .notEmpty()
    .withMessage('Password confirmation is required')
    .custom((value, { req }) => value === req.body.password)
    .withMessage('Passwords do not match'),

  validate
];




export const loginValidator = [

  body('email')
    .trim()
    .notEmpty()
    .withMessage('Email is required'),

  body('password')
    .notEmpty()
    .withMessage('Password is required'),

    validate
]