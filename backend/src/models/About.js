const mongoose = require('mongoose');

const aboutSchema = new mongoose.Schema({
  title: String,
  bio: String,
  fullBio: String,
  profileImage: String,
  email: String,
  phone: String,
  location: String,
  resume: String,
  social: {
    github: String,
    linkedin: String,
    twitter: String,
    instagram: String,
    portfolio: String
  },
  education: [{
    degree: String,
    university: String,
    field: String,
    graduationYear: Number,
    description: String
  }],
  experience: [{
    title: String,
    company: String,
    startDate: Date,
    endDate: Date,
    description: String,
    responsibilities: [String]
  }],
  certifications: [{
    name: String,
    issuer: String,
    issuedDate: Date,
    credentialUrl: String
  }],
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('About', aboutSchema);
