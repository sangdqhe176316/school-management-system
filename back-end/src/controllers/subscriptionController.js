const Subscription = require('../models/Subscription');
const Student = require('../models/Student');

// Create a new subscription
exports.createSubscription = async (req, res) => {
  try {
    const { 
      student_id, 
      package_name, 
      package_type,
      description,
      start_date, 
      end_date, 
      total_sessions,
      price,
      notes
    } = req.body;
    
    // Check if student exists
    const student = await Student.findById(student_id);
    if (!student) {
      return res.status(404).json({
        success: false,
        message: 'Student not found'
      });
    }
    
    // Validate dates
    if (new Date(start_date) >= new Date(end_date)) {
      return res.status(400).json({
        success: false,
        message: 'End date must be after start date'
      });
    }
    
    const subscription = new Subscription({
      student_id,
      package_name,
      package_type: package_type || 'basic',
      description,
      start_date,
      end_date,
      total_sessions,
      price,
      notes,
      used_sessions: 0,
      status: 'active',
      payment_status: 'pending'
    });
    
    await subscription.save();
    
    // Populate student information
    await subscription.populate('student_id', 'name current_grade');
    
    res.status(201).json({
      success: true,
      data: subscription,
      message: 'Subscription created successfully'
    });
  } catch (error) {
    console.error('Error creating subscription:', error);
    res.status(500).json({
      success: false,
      message: error.message || 'Failed to create subscription'
    });
  }
};

// Mark a session as used
exports.useSession = async (req, res) => {
  try {
    const { id } = req.params;
    
    const subscription = await Subscription.findById(id);
    if (!subscription) {
      return res.status(404).json({
        success: false,
        message: 'Subscription not found'
      });
    }
    
    // Check if subscription has remaining sessions
    if (subscription.used_sessions >= subscription.total_sessions) {
      return res.status(400).json({
        success: false,
        message: 'No remaining sessions in this subscription'
      });
    }
    
    // Check if subscription is still valid
    const currentDate = new Date();
    if (currentDate > subscription.end_date) {
      return res.status(400).json({
        success: false,
        message: 'Subscription has expired'
      });
    }
    
    if (subscription.status !== 'active') {
      return res.status(400).json({
        success: false,
        message: `Subscription is not active (status: ${subscription.status})`
      });
    }
    
    // Increment used sessions
    subscription.used_sessions += 1;
    await subscription.save();
    
    // Populate student information
    await subscription.populate('student_id', 'name current_grade');
    
    res.status(200).json({
      success: true,
      data: subscription,
      message: 'Session marked as used successfully'
    });
  } catch (error) {
    console.error('Error using session:', error);
    res.status(500).json({
      success: false,
      message: error.message || 'Failed to mark session as used'
    });
  }
};

// Get subscription by ID with status
exports.getSubscriptionById = async (req, res) => {
  try {
    const subscription = await Subscription.findById(req.params.id)
      .populate('student_id', 'name current_grade email');
    
    if (!subscription) {
      return res.status(404).json({
        success: false,
        message: 'Subscription not found'
      });
    }
    
    res.status(200).json({
      success: true,
      data: subscription
    });
  } catch (error) {
    console.error('Error fetching subscription:', error);
    res.status(500).json({
      success: false,
      message: error.message || 'Failed to fetch subscription'
    });
  }
};

// Get all subscriptions for a student
exports.getStudentSubscriptions = async (req, res) => {
  try {
    const { student_id } = req.params;
    
    const subscriptions = await Subscription.find({ student_id })
      .populate('student_id', 'name current_grade')
      .sort({ createdAt: -1 });
    
    res.status(200).json({
      success: true,
      count: subscriptions.length,
      data: subscriptions
    });
  } catch (error) {
    console.error('Error fetching student subscriptions:', error);
    res.status(500).json({
      success: false,
      message: error.message || 'Failed to fetch student subscriptions'
    });
  }
};

// Get all subscriptions with filtering
exports.getAllSubscriptions = async (req, res) => {
  try {
    const { 
      status, 
      package_type, 
      payment_status,
      student_name,
      page = 1,
      limit = 10
    } = req.query;
    
    let query = {};
    
    // Filter by status
    if (status) {
      query.status = status;
    }
    
    // Filter by package type
    if (package_type) {
      query.package_type = package_type;
    }
    
    // Filter by payment status
    if (payment_status) {
      query.payment_status = payment_status;
    }
    
    // Filter by student name (using regex for partial match)
    if (student_name) {
      const students = await Student.find({ 
        name: { $regex: student_name, $options: 'i' } 
      }).select('_id');
      query.student_id = { $in: students.map(s => s._id) };
    }
    
    const skip = (page - 1) * limit;
    
    const subscriptions = await Subscription.find(query)
      .populate('student_id', 'name current_grade')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(parseInt(limit));
    
    const total = await Subscription.countDocuments(query);
    
    res.status(200).json({
      success: true,
      count: subscriptions.length,
      total,
      page: parseInt(page),
      totalPages: Math.ceil(total / limit),
      data: subscriptions
    });
  } catch (error) {
    console.error('Error fetching all subscriptions:', error);
    res.status(500).json({
      success: false,
      message: error.message || 'Failed to fetch subscriptions'
    });
  }
};

// Update subscription
exports.updateSubscription = async (req, res) => {
  try {
    const { id } = req.params;
    const updateData = req.body;
    
    // Remove fields that shouldn't be updated
    delete updateData.used_sessions;
    delete updateData.student_id;
    
    const subscription = await Subscription.findByIdAndUpdate(
      id,
      updateData,
      { new: true, runValidators: true }
    ).populate('student_id', 'name current_grade');
    
    if (!subscription) {
      return res.status(404).json({
        success: false,
        message: 'Subscription not found'
      });
    }
    
    res.status(200).json({
      success: true,
      data: subscription,
      message: 'Subscription updated successfully'
    });
  } catch (error) {
    console.error('Error updating subscription:', error);
    res.status(500).json({
      success: false,
      message: error.message || 'Failed to update subscription'
    });
  }
};

// Cancel subscription
exports.cancelSubscription = async (req, res) => {
  try {
    const { id } = req.params;
    const { reason } = req.body;
    
    const subscription = await Subscription.findById(id);
    if (!subscription) {
      return res.status(404).json({
        success: false,
        message: 'Subscription not found'
      });
    }
    
    if (subscription.status === 'cancelled') {
      return res.status(400).json({
        success: false,
        message: 'Subscription is already cancelled'
      });
    }
    
    subscription.status = 'cancelled';
    if (reason) {
      subscription.notes = (subscription.notes || '') + `\nCancelled: ${reason}`;
    }
    
    await subscription.save();
    
    res.status(200).json({
      success: true,
      data: subscription,
      message: 'Subscription cancelled successfully'
    });
  } catch (error) {
    console.error('Error cancelling subscription:', error);
    res.status(500).json({
      success: false,
      message: error.message || 'Failed to cancel subscription'
    });
  }
};

// Get subscription statistics
exports.getSubscriptionStats = async (req, res) => {
  try {
    const stats = await Subscription.aggregate([
      {
        $group: {
          _id: null,
          totalSubscriptions: { $sum: 1 },
          activeSubscriptions: {
            $sum: { $cond: [{ $eq: ['$status', 'active'] }, 1, 0] }
          },
          expiredSubscriptions: {
            $sum: { $cond: [{ $eq: ['$status', 'expired'] }, 1, 0] }
          },
          completedSubscriptions: {
            $sum: { $cond: [{ $eq: ['$status', 'completed'] }, 1, 0] }
          },
          totalSessions: { $sum: '$total_sessions' },
          usedSessions: { $sum: '$used_sessions' },
          totalRevenue: { $sum: { $ifNull: ['$price', 0] } }
        }
      }
    ]);
    
    const packageTypeStats = await Subscription.aggregate([
      {
        $group: {
          _id: '$package_type',
          count: { $sum: 1 }
        }
      }
    ]);
    
    res.status(200).json({
      success: true,
      data: {
        overview: stats[0] || {},
        packageTypes: packageTypeStats
      }
    });
  } catch (error) {
    console.error('Error fetching subscription stats:', error);
    res.status(500).json({
      success: false,
      message: error.message || 'Failed to fetch subscription statistics'
    });
  }
}; 