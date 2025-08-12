const ClassRegistration = require('../models/ClassRegistration');
const Class = require('../models/Class');
const Student = require('../models/Student');

// Register a student for a class
exports.registerStudentForClass = async (req, res) => {
  try {
    const { class_id } = req.params;
    const { student_id } = req.body;
    
    // Check if class exists
    const classData = await Class.findById(class_id);
    if (!classData) {
      return res.status(404).json({
        success: false,
        message: 'Class not found'
      });
    }
    
    // Check if student exists
    const student = await Student.findById(student_id);
    if (!student) {
      return res.status(404).json({
        success: false,
        message: 'Student not found'
      });
    }
    
    // Check for schedule conflicts
    const conflictingRegistration = await ClassRegistration.findOne({
      student_id,
      class_id: { $ne: class_id }
    }).populate('class_id');
    
    if (conflictingRegistration) {
      const existingClass = conflictingRegistration.class_id;
      if (existingClass.day_of_week === classData.day_of_week && 
          existingClass.time_slot === classData.time_slot) {
        return res.status(400).json({
          success: false,
          message: 'Student already has a class at this time slot'
        });
      }
    }
    
    // Check if student is already registered for this class
    const existingRegistration = await ClassRegistration.findOne({
      class_id,
      student_id
    });
    
    if (existingRegistration) {
      return res.status(400).json({
        success: false,
        message: 'Student is already registered for this class'
      });
    }
    
    // Check if class is full
    const currentRegistrations = await ClassRegistration.countDocuments({ class_id });
    if (currentRegistrations >= classData.max_students) {
      return res.status(400).json({
        success: false,
        message: 'Class is full'
      });
    }
    
    // Create registration
    const registration = new ClassRegistration({
      class_id,
      student_id
    });
    
    await registration.save();
    
    // Populate references
    await registration.populate([
      { path: 'class_id', select: 'name subject day_of_week time_slot teacher_name' },
      { path: 'student_id', select: 'name current_grade' }
    ]);
    
    res.status(201).json({
      success: true,
      data: registration
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Get all registrations for a class
exports.getClassRegistrations = async (req, res) => {
  try {
    const { class_id } = req.params;
    
    const registrations = await ClassRegistration.find({ class_id })
      .populate('student_id', 'name current_grade')
      .populate('class_id', 'name subject day_of_week time_slot');
    
    res.status(200).json({
      success: true,
      count: registrations.length,
      data: registrations
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Get all registrations for a student
exports.getStudentRegistrations = async (req, res) => {
  try {
    const { student_id } = req.params;
    
    const registrations = await ClassRegistration.find({ student_id })
      .populate('class_id', 'name subject day_of_week time_slot teacher_name')
      .populate('student_id', 'name current_grade');
    
    res.status(200).json({
      success: true,
      count: registrations.length,
      data: registrations
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
}; 