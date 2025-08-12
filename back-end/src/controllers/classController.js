const Class = require('../models/Class');
const ClassRegistration = require('../models/ClassRegistration');

// Create a new class
exports.createClass = async (req, res) => {
  try {
    const { name, subject, day_of_week, time_slot, teacher_name, max_students } = req.body;
    
    const newClass = new Class({
      name,
      subject,
      day_of_week,
      time_slot,
      teacher_name,
      max_students
    });
    
    await newClass.save();
    
    res.status(201).json({
      success: true,
      data: newClass
    });
  } catch (error) {
    console.error('Error creating class:', error);
    res.status(500).json({
      success: false,
      message: error.message || 'Failed to create class'
    });
  }
};

// Get classes by day of week
exports.getClassesByDay = async (req, res) => {
  try {
    const { day } = req.query;
    
    let query = {};
    if (day) {
      query.day_of_week = day.toLowerCase();
    }
    
    const classes = await Class.find(query).sort({ time_slot: 1 });
    
    res.status(200).json({
      success: true,
      count: classes.length,
      data: classes
    });
  } catch (error) {
    console.error('Error fetching classes by day:', error);
    res.status(500).json({
      success: false,
      message: error.message || 'Failed to fetch classes'
    });
  }
};

// Get all classes
exports.getAllClasses = async (req, res) => {
  try {
    const classes = await Class.find().sort({ day_of_week: 1, time_slot: 1 });
    
    res.status(200).json({
      success: true,
      count: classes.length,
      data: classes
    });
  } catch (error) {
    console.error('Error fetching all classes:', error);
    res.status(500).json({
      success: false,
      message: error.message || 'Failed to fetch classes'
    });
  }
};

// Get class by ID
exports.getClassById = async (req, res) => {
  try {
    const classData = await Class.findById(req.params.id);
    
    if (!classData) {
      return res.status(404).json({
        success: false,
        message: 'Class not found'
      });
    }
    
    res.status(200).json({
      success: true,
      data: classData
    });
  } catch (error) {
    console.error('Error fetching class by ID:', error);
    res.status(500).json({
      success: false,
      message: error.message || 'Failed to fetch class'
    });
  }
};

// Get students by class ID
exports.getStudentsByClass = async (req, res) => {
  try {
    const { id } = req.params;
    
    // Check if class exists
    const classData = await Class.findById(id);
    if (!classData) {
      return res.status(404).json({
        success: false,
        message: 'Class not found'
      });
    }
    
    // Get all registrations for this class
    const registrations = await ClassRegistration.find({ class_id: id })
      .populate({
        path: 'student_id',
        select: 'name current_grade gender parent_id',
        populate: {
          path: 'parent_id',
          select: 'name email phone'
        }
      })
      .sort({ createdAt: 1 });
    
    // Format the response
    const students = registrations.map(registration => ({
      registration_id: registration._id,
      student: registration.student_id,
      parent: registration.student_id?.parent_id, // parent_id is nested in student
      registration_date: registration.createdAt,
      status: registration.status || 'active'
    }));
    
    res.status(200).json({
      success: true,
      class: {
        id: classData._id,
        name: classData.name,
        subject: classData.subject,
        day_of_week: classData.day_of_week,
        time_slot: classData.time_slot,
        teacher_name: classData.teacher_name,
        max_students: classData.max_students,
        current_students: students.length
      },
      count: students.length,
      data: students
    });
  } catch (error) {
    console.error('Error fetching students by class:', error);
    res.status(500).json({
      success: false,
      message: error.message || 'Failed to fetch students by class'
    });
  }
}; 