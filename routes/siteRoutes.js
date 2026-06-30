const express = require('express');
const router = express.Router();
const siteController = require('../controllers/siteController');

router.get('/', siteController.getHome);
router.get('/projects/:id', siteController.getProjectDetails);

module.exports = router;
