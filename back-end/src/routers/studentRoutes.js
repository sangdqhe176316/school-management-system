const express = require('express');
const router = express.Router();
const studentController = require('../controllers/studentController');

// POST /api/students – tạo học sinh (đính kèm parent_id)
router.post('/', studentController.createStudent);

// GET /api/students/{id} – xem chi tiết, bao gồm thông tin parent
router.get('/:id', studentController.getStudentById);

// GET /api/students – xem tất cả học sinh
router.get('/', studentController.getAllStudents);

module.exports = router; 