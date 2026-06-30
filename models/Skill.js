const mongoose = require('mongoose');

const skillSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Skill name is required'],
      trim: true,
    },
    category: {
      type: String,
      trim: true,
      default: 'General', // e.g. Frontend, Backend, Tools, Database
    },
    proficiency: {
      type: Number, // 0-100, drives the progress bar on the public page
      min: 0,
      max: 100,
      default: 70,
    },
    order: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Skill', skillSchema);
