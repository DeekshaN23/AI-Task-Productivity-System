const router = require('express').Router();
const { body } = require('express-validator');
const controller = require('../controllers/authController');
const auth = require('../middleware/auth');
router.post('/register', [body('name').trim().notEmpty().withMessage('Name is required.').isLength({ max: 60 }), body('email').isEmail().normalizeEmail().withMessage('Enter a valid email.'), body('password').isLength({ min: 8 }).withMessage('Password must contain at least 8 characters.')], controller.register);
router.post('/login', [body('email').isEmail().normalizeEmail(), body('password').notEmpty()], controller.login);
router.get('/me', auth, controller.me);
module.exports = router;
