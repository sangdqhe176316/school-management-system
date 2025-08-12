const express = require('express');
const router = express.Router();
const subscriptionController = require('../controllers/subscriptionController');

// POST /api/subscriptions – khởi tạo gói học
router.post('/', subscriptionController.createSubscription);

// GET /api/subscriptions – xem tất cả gói học với filter và pagination
router.get('/', subscriptionController.getAllSubscriptions);

// GET /api/subscriptions/stats – thống kê gói học
router.get('/stats', subscriptionController.getSubscriptionStats);

// PATCH /api/subscriptions/{id}/use – đánh dấu đã dùng 1 buổi
router.patch('/:id/use', subscriptionController.useSession);

// PATCH /api/subscriptions/{id}/cancel – hủy gói học
router.patch('/:id/cancel', subscriptionController.cancelSubscription);

// GET /api/subscriptions/{id} – xem trạng thái gói
router.get('/:id', subscriptionController.getSubscriptionById);

// PUT /api/subscriptions/{id} – cập nhật gói học
router.put('/:id', subscriptionController.updateSubscription);

// GET /api/students/{student_id}/subscriptions – xem tất cả gói học của học sinh
router.get('/students/:student_id/subscriptions', subscriptionController.getStudentSubscriptions);

module.exports = router; 