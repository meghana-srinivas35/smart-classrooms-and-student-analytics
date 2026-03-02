const mongoose = require('mongoose');

const notificationSchema = new mongoose.Schema({
  recipient: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  title: { type: String, required: true },
  message: { type: String, required: true },
  type: { 
    type: String, 
    enum: ['reminder', 'assignment', 'grade', 'announcement', 'warning'], 
    required: true 
  },
  priority: { type: String, enum: ['low', 'medium', 'high'], default: 'medium' },
  isRead: { type: Boolean, default: false },
  scheduledFor: { type: Date },
  relatedId: { type: mongoose.Schema.Types.ObjectId },
  relatedModel: { type: String, enum: ['Class', 'Assignment', 'Subject'] }
}, { timestamps: true });

module.exports = mongoose.model('Notification', notificationSchema);