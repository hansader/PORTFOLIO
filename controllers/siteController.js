const Project = require('../models/Project');
const Skill = require('../models/Skill');
const Profile = require('../models/Profile');

// @desc    Public homepage — hero, about, skills, projects
// @route   GET /
exports.getHome = async (req, res) => {
  try {
    const profile = (await Profile.findOne()) || {};
    const projects = await Project.find().sort({ order: 1, createdAt: -1 });
    const skills = await Skill.find().sort({ category: 1, order: 1 });

    // Group skills by category for the public page
    const skillGroups = {};
    skills.forEach((s) => {
      if (!skillGroups[s.category]) skillGroups[s.category] = [];
      skillGroups[s.category].push(s);
    });

    res.render('public/home', {
      title: 'Portfolio',
      layout: false, // public site uses its own standalone layout
      profile,
      projects,
      skillGroups,
    });
  } catch (err) {
    console.error(err);
    res.status(500).send('Something went wrong loading the portfolio.');
  }
};

// @desc    Single project detail (public)
// @route   GET /projects/:id
exports.getProjectDetails = async (req, res) => {
  try {
    const project = await Project.findById(req.params.id);
    if (!project) return res.redirect('/');
    const profile = (await Profile.findOne()) || {};
    res.render('public/project-details', {
      title: project.title,
      layout: false,
      project,
      profile,
    });
  } catch (err) {
    console.error(err);
    res.redirect('/');
  }
};
