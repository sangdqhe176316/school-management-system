const express = require('express');
const router = express.Router();
const classController = require('../controllers/classController');

// POST /api/classes – tạo lớp mới
router.post('/', classController.createClass);

// GET /api/classes?day={weekday} – danh sách lớp theo ngày
router.get('/', classController.getClassesByDay);

// GET /api/classes/all – xem tất cả lớp (must come before /:id)
router.get('/all', classController.getAllClasses);

// GET /api/classes/{id} – xem chi tiết lớp
router.get('/:id', classController.getClassById);

// GET /api/classes/{id}/students – xem danh sách học sinh của lớp
router.get('/:id/students', classController.getStudentsByClass);

module.exports = router; 