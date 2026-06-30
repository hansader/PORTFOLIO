const mongoose = require('mongoose');

// This collection holds exactly one document: the portfolio owner's
// profile info. It's fetched/updated via a singleton pattern in the
// controller rather than by _id.

const profileSchema = new mongoose.Schema(
  {
    name: { type: String, default: 'Your Name' },
    tagline: { type: String, default: 'Full-Stack Developer' },
    bio: { type: String, default: 'Tell visitors a little about yourself here.' },
    email: { type: String, default: '' },
    location: { type: String, default: '' },
    github: { type: String, default: '' },
    linkedin: { type: String, default: '' },
    twitter: { type: String, default: '' },
    resumeUrl: { type: String, default: '' },
    avatar: { type: String, default: '' }, // /uploads/filename.jpg
  },
  { timestamps: true }
);

module.exports = mongoose.model('Profile', profileSchema);
