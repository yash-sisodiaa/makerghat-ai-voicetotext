const mongoose = require('mongoose');

const analysisSchema = new mongoose.Schema({
  filename: String,
  transcript: [
    {
      speaker: String,
      text: String,
      start: Number,
      end: Number,
    }
  ],
  metrics: {
    totalDuration: Number,
    teacherTalkTime: Number,
    studentTalkTime: Number,
    teacherDominanceRatio: Number,
    questionCount: Number,
    studentResponseCount: Number,
  },
  summary: String,
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model('Analysis', analysisSchema);
