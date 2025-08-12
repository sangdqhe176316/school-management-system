const mongoose = require('mongoose');

const classRegistrationSchema = new mongoose.Schema({
  class_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Class',
    required: true
  },
  student_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Student',
    required: true
  }
}, {
  timestamps: true
});

// Ensure unique combination of class_id and student_id
classRegistrationSchema.index({ class_id: 1, student_id: 1 }, { unique: true });

module.exports = mongoose.model('ClassRegistration', classRegistrationSchema); 