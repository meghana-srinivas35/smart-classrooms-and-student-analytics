const mongoose = require('mongoose');

const subjectSchema = new mongoose.Schema({
  name: { type: String, required: true },
  code: { type: String, required: true, unique: true },
  credits: { type: Number, required: true },
  semester: { type: Number, required: true },
  department: { type: String, required: true },
  faculty: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  syllabus: {
    topics: [{
      name: { type: String, required: true },
      description: { type: String },
      isCompleted: { type: Boolean, default: false },
      completedDate: { type: Date },
      estimatedHours: { type: Number }
    }],
    totalTopics: { type: Number, default: 0 },
    completedTopics: { type: Number, default: 0 }
  },
  referenceMaterials: [{
    title: { type: String, required: true },
    type: { type: String, enum: ['book', 'pdf', 'video', 'link'] },
    url: { type: String },
    description: { type: String }
  }],
  questionBank: [{
    question: { type: String, required: true },
    options: [{ type: String }],
    correctAnswer: { type: String },
    difficulty: { type: String, enum: ['easy', 'medium', 'hard'] },
    topic: { type: String }
  }]
}, { timestamps: true });

module.exports = mongoose.model('Subject', subjectSchema);