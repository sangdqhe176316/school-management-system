const express = require('express');
const router = express.Router();
const classRegistrationController = require('../controllers/classRegistrationController');

// POST /api/classes/{class_id}/register – đăng ký học sinh vào lớp
router.post('/:class_id/register', classRegistrationController.registerStudentForClass);

// GET /api/classes/{class_id}/registrations – xem danh sách đăng ký của lớp
router.get('/:class_id/registrations', classRegistrationController.getClassRegistrations);

// GET /api/students/{student_id}/registrations – xem danh sách đăng ký của học sinh
router.get('/students/:student_id/registrations', classRegistrationController.getStudentRegistrations);

module.exports = router; 