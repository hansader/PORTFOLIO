const express = require('express');
const router = express.Router();
const upload = require('../config/multerConfig');
const adminController = require('../controllers/adminController');
const { requireAdmin } = require('../middleware/auth');

// Every route below requires an authenticated admin session
router.use(requireAdmin);

router.get('/dashboard', adminController.getDashboard);

// Projects
router.get('/projects', adminController.getAllProjects);
router.get('/projects/add', adminController.getAddProjectForm);
router.post('/projects', upload.single('image'), adminController.createProject);
router.get('/projects/:id/edit', adminController.getEditProjectForm);
router.put('/projects/:id', upload.single('image'), adminController.updateProject);
router.delete('/projects/:id', adminController.deleteProject);

// Skills
router.get('/skills', adminController.getAllSkills);
router.post('/skills', adminController.createSkill);
router.put('/skills/:id', adminController.updateSkill);
router.delete('/skills/:id', adminController.deleteSkill);

// Profile / About
router.get('/profile', adminController.getProfileForm);
router.put('/profile', upload.single('avatar'), adminController.updateProfile);

module.exports = router;
