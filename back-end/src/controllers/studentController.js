const Student = require('../models/Student');
const Parent = require('../models/Parent');

// Create a new student
exports.createStudent = async (req, res) => {
  try {
    const { name, dob, gender, current_grade, parent_id } = req.body;
    
    // Check if parent exists
    const parent = await Parent.findById(parent_id);
    if (!parent) {
      return res.status(404).json({
        success: false,
        message: 'Parent not found'
      });
    }
    
    const student = new Student({
      name,
      dob,
      gender,
      current_grade,
      parent_id
    });
    
    await student.save();
    
    // Populate parent information
    await student.populate('parent_id', 'name phone email');
    
    res.status(201).json({
      success: true,
      data: student
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Get student by ID with parent information
exports.getStudentById = async (req, res) => {
  try {
    const student = await Student.findById(req.params.id).populate('parent_id', 'name phone email');
    
    if (!student) {
      return res.status(404).json({
        success: false,
        message: 'Student not found'
      });
    }
    
    res.status(200).json({
      success: true,
      data: student
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Get all students with parent information
exports.getAllStudents = async (req, res) => {
  try {
    const students = await Student.find().populate('parent_id', 'name phone email').sort({ createdAt: -1 });
    
    res.status(200).json({
      success: true,
      count: students.length,
      data: students
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
}; 