const mongoose = require('mongoose');

const subscriptionSchema = new mongoose.Schema({
  student_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Student',
    required: true
  },
  package_name: {
    type: String,
    required: true,
    trim: true
  },
  package_type: {
    type: String,
    enum: ['basic', 'premium', 'vip', 'custom'],
    default: 'basic'
  },
  description: {
    type: String,
    trim: true
  },
  start_date: {
    type: Date,
    required: true
  },
  end_date: {
    type: Date,
    required: true
  },
  total_sessions: {
    type: Number,
    required: true,
    min: 1
  },
  used_sessions: {
    type: Number,
    default: 0,
    min: 0
  },
  price: {
    type: Number,
    min: 0
  },
  status: {
    type: String,
    enum: ['active', 'expired', 'completed', 'cancelled'],
    default: 'active'
  },
  payment_status: {
    type: String,
    enum: ['pending', 'paid', 'overdue'],
    default: 'pending'
  },
  notes: {
    type: String,
    trim: true
  }
}, {
  timestamps: true
});

// Virtual for remaining sessions
subscriptionSchema.virtual('remaining_sessions').get(function() {
  return this.total_sessions - this.used_sessions;
});

// Virtual for usage percentage
subscriptionSchema.virtual('usage_percentage').get(function() {
  return Math.round((this.used_sessions / this.total_sessions) * 100);
});

// Virtual for days remaining
subscriptionSchema.virtual('days_remaining').get(function() {
  const now = new Date();
  const end = new Date(this.end_date);
  const diffTime = end - now;
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  return diffDays > 0 ? diffDays : 0;
});

// Virtual for subscription status
subscriptionSchema.virtual('is_active').get(function() {
  const now = new Date();
  return this.start_date <= now && this.end_date >= now && this.status === 'active';
});

// Ensure used_sessions doesn't exceed total_sessions
subscriptionSchema.pre('save', function(next) {
  if (this.used_sessions > this.total_sessions) {
    return next(new Error('Used sessions cannot exceed total sessions'));
  }
  
  // Auto-update status based on dates and usage
  const now = new Date();
  if (this.end_date < now) {
    this.status = 'expired';
  } else if (this.used_sessions >= this.total_sessions) {
    this.status = 'completed';
  }
  
  next();
});

// Index for better query performance
subscriptionSchema.index({ student_id: 1, status: 1 });
subscriptionSchema.index({ end_date: 1 });
subscriptionSchema.index({ status: 1 });

module.exports = mongoose.model('Subscription', subscriptionSchema); 