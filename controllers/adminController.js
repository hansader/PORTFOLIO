const fs = require('fs');
const path = require('path');
const Project = require('../models/Project');
const Skill = require('../models/Skill');
const Profile = require('../models/Profile');

const deleteFileIfExists = (relativePath) => {
  if (!relativePath) return;
  const fullPath = path.join(__dirname, '..', 'public', relativePath);
  if (fs.existsSync(fullPath)) fs.unlinkSync(fullPath);
};

// @desc    Admin dashboard — quick stats + recent items
// @route   GET /admin/dashboard
exports.getDashboard = async (req, res) => {
  try {
    const totalProjects = await Project.countDocuments();
    const featuredCount = await Project.countDocuments({ featured: true });
    const totalSkills = await Skill.countDocuments();
    const recentProjects = await Project.find().sort({ createdAt: -1 }).limit(5);

    res.render('admin/dashboard', {
      title: 'Dashboard',
      stats: { totalProjects, featuredCount, totalSkills },
      recentProjects,
      success: req.flash('success'),
      error: req.flash('error'),
    });
  } catch (err) {
    console.error(err);
    req.flash('error', 'Failed to load dashboard.');
    res.redirect('/admin/login');
  }
};

/* ---------------------------- PROJECTS CRUD ---------------------------- */

// @desc    List all projects (admin table view)
// @route   GET /admin/projects
exports.getAllProjects = async (req, res) => {
  try {
    const projects = await Project.find().sort({ order: 1, createdAt: -1 });
    res.render('admin/projects-list', {
      title: 'Manage Projects',
      projects,
      success: req.flash('success'),
      error: req.flash('error'),
    });
  } catch (err) {
    console.error(err);
    req.flash('error', 'Failed to load projects.');
    res.redirect('/admin/dashboard');
  }
};

// @desc    Show add project form
// @route   GET /admin/projects/add
exports.getAddProjectForm = (req, res) => {
  res.render('admin/project-form', { title: 'Add Project', project: null });
};

// @desc    Create project
// @route   POST /admin/projects
exports.createProject = async (req, res) => {
  try {
    const { title, description, techStack, category, liveUrl, repoUrl, featured, order } = req.body;
    const image = req.file ? `/uploads/${req.file.filename}` : '';

    await Project.create({
      title,
      description,
      techStack: techStack ? techStack.split(',').map((t) => t.trim()).filter(Boolean) : [],
      category,
      liveUrl,
      repoUrl,
      featured: featured === 'on',
      order: Number(order) || 0,
      image,
    });

    req.flash('success', `"${title}" was added to your portfolio.`);
    res.redirect('/admin/projects');
  } catch (err) {
    console.error(err);
    req.flash('error', err.message || 'Failed to add project.');
    res.redirect('/admin/projects/add');
  }
};

// @desc    Show edit project form
// @route   GET /admin/projects/:id/edit
exports.getEditProjectForm = async (req, res) => {
  try {
    const project = await Project.findById(req.params.id);
    if (!project) {
      req.flash('error', 'Project not found.');
      return res.redirect('/admin/projects');
    }
    res.render('admin/project-form', { title: 'Edit Project', project });
  } catch (err) {
    console.error(err);
    req.flash('error', 'Invalid project ID.');
    res.redirect('/admin/projects');
  }
};

// @desc    Update project
// @route   PUT /admin/projects/:id
exports.updateProject = async (req, res) => {
  try {
    const { title, description, techStack, category, liveUrl, repoUrl, featured, order } = req.body;
    const project = await Project.findById(req.params.id);

    if (!project) {
      req.flash('error', 'Project not found.');
      return res.redirect('/admin/projects');
    }

    project.title = title;
    project.description = description;
    project.techStack = techStack ? techStack.split(',').map((t) => t.trim()).filter(Boolean) : [];
    project.category = category;
    project.liveUrl = liveUrl;
    project.repoUrl = repoUrl;
    project.featured = featured === 'on';
    project.order = Number(order) || 0;

    if (req.file) {
      deleteFileIfExists(project.image);
      project.image = `/uploads/${req.file.filename}`;
    }

    await project.save();
    req.flash('success', `"${project.title}" was updated.`);
    res.redirect('/admin/projects');
  } catch (err) {
    console.error(err);
    req.flash('error', err.message || 'Failed to update project.');
    res.redirect(`/admin/projects/${req.params.id}/edit`);
  }
};

// @desc    Delete project
// @route   DELETE /admin/projects/:id
exports.deleteProject = async (req, res) => {
  try {
    const project = await Project.findById(req.params.id);
    if (!project) {
      req.flash('error', 'Project not found.');
      return res.redirect('/admin/projects');
    }
    deleteFileIfExists(project.image);
    await Project.findByIdAndDelete(req.params.id);
    req.flash('success', `"${project.title}" was removed.`);
    res.redirect('/admin/projects');
  } catch (err) {
    console.error(err);
    req.flash('error', 'Failed to delete project.');
    res.redirect('/admin/projects');
  }
};

/* ----------------------------- SKILLS CRUD ----------------------------- */

// @desc    List + add skills on one page
// @route   GET /admin/skills
exports.getAllSkills = async (req, res) => {
  try {
    const skills = await Skill.find().sort({ category: 1, order: 1 });
    res.render('admin/skills-list', {
      title: 'Manage Skills',
      skills,
      success: req.flash('success'),
      error: req.flash('error'),
    });
  } catch (err) {
    console.error(err);
    req.flash('error', 'Failed to load skills.');
    res.redirect('/admin/dashboard');
  }
};

// @desc    Create skill
// @route   POST /admin/skills
exports.createSkill = async (req, res) => {
  try {
    const { name, category, proficiency, order } = req.body;
    await Skill.create({
      name,
      category,
      proficiency: Number(proficiency) || 70,
      order: Number(order) || 0,
    });
    req.flash('success', `"${name}" was added to your skills.`);
    res.redirect('/admin/skills');
  } catch (err) {
    console.error(err);
    req.flash('error', err.message || 'Failed to add skill.');
    res.redirect('/admin/skills');
  }
};

// @desc    Update skill (inline edit from the list page)
// @route   PUT /admin/skills/:id
exports.updateSkill = async (req, res) => {
  try {
    const { name, category, proficiency, order } = req.body;
    await Skill.findByIdAndUpdate(req.params.id, {
      name,
      category,
      proficiency: Number(proficiency) || 70,
      order: Number(order) || 0,
    });
    req.flash('success', 'Skill updated.');
    res.redirect('/admin/skills');
  } catch (err) {
    console.error(err);
    req.flash('error', 'Failed to update skill.');
    res.redirect('/admin/skills');
  }
};

// @desc    Delete skill
// @route   DELETE /admin/skills/:id
exports.deleteSkill = async (req, res) => {
  try {
    await Skill.findByIdAndDelete(req.params.id);
    req.flash('success', 'Skill removed.');
    res.redirect('/admin/skills');
  } catch (err) {
    console.error(err);
    req.flash('error', 'Failed to delete skill.');
    res.redirect('/admin/skills');
  }
};

/* ------------------------------- PROFILE -------------------------------- */

// @desc    Show profile/about editor
// @route   GET /admin/profile
exports.getProfileForm = async (req, res) => {
  try {
    let profile = await Profile.findOne();
    if (!profile) profile = await Profile.create({});
    res.render('admin/profile-form', {
      title: 'Edit Profile',
      profile,
      success: req.flash('success'),
      error: req.flash('error'),
    });
  } catch (err) {
    console.error(err);
    req.flash('error', 'Failed to load profile.');
    res.redirect('/admin/dashboard');
  }
};

// @desc    Update profile (singleton document)
// @route   PUT /admin/profile
exports.updateProfile = async (req, res) => {
  try {
    const { name, tagline, bio, email, location, github, linkedin, twitter, resumeUrl } = req.body;
    let profile = await Profile.findOne();
    if (!profile) profile = new Profile();

    profile.name = name;
    profile.tagline = tagline;
    profile.bio = bio;
    profile.email = email;
    profile.location = location;
    profile.github = github;
    profile.linkedin = linkedin;
    profile.twitter = twitter;
    profile.resumeUrl = resumeUrl;

    if (req.file) {
      deleteFileIfExists(profile.avatar);
      profile.avatar = `/uploads/${req.file.filename}`;
    }

    await profile.save();
    req.flash('success', 'Profile updated.');
    res.redirect('/admin/profile');
  } catch (err) {
    console.error(err);
    req.flash('error', err.message || 'Failed to update profile.');
    res.redirect('/admin/profile');
  }
};
