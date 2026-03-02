const mongoose = require('mongoose');

const classSchema = new mongoose.Schema({
  subject: { type: mongoose.Schema.Types.ObjectId, ref: 'Subject', required: true },
  faculty: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  section: { type: String, required: true },
  startTime: { type: Date, required: true },
  endTime: { type: Date, required: true },
  location: { type: String, required: true },
  type: { type: String, enum: ['lecture', 'lab', 'tutorial'], default: 'lecture' },
  topicsToDiscuss: [{ type: String }],
  topicsDiscussed: [{ type: String }],
  students: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
  attendance: [{
    student: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    status: { type: String, enum: ['present', 'absent', 'late'], default: 'absent' },
    timestamp: { type: Date, default: Date.now }
  }],
  isActive: { type: Boolean, default: true },
  isCompleted: { type: Boolean, default: false }
}, { timestamps: true });

module.exports = mongoose.model('Class', classSchema);