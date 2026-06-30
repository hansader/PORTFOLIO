const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const { redirectIfAdmin } = require('../middleware/auth');

router.get('/login', redirectIfAdmin, authController.getLoginForm);
router.post('/login', redirectIfAdmin, authController.postLogin);
router.post('/logout', authController.logout);

module.exports = router;
