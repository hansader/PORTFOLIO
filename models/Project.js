const mongoose = require('mongoose');

const projectSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Project title is required'],
      trim: true,
    },
    description: {
      type: String,
      required: [true, 'A short description is required'],
      trim: true,
    },
    techStack: {
      // stored as a comma-separated string in the form, split into an array
      type: [String],
      default: [],
    },
    category: {
      type: String,
      trim: true,
      default: 'General',
    },
    liveUrl: {
      type: String,
      trim: true,
      default: '',
    },
    repoUrl: {
      type: String,
      trim: true,
      default: '',
    },
    featured: {
      type: Boolean,
      default: false,
    },
    image: {
      type: String, // /uploads/filename.jpg
      default: '',
    },
    order: {
      type: Number,
      default: 0, // lower = appears first on the public page
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Project', projectSchema);
