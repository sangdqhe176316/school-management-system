const express = require('express');
const router = express.Router();
const parentController = require('../controllers/parentController');

// POST /api/parents – tạo phụ huynh
router.post('/', parentController.createParent);

// GET /api/parents/{id} – xem chi tiết
router.get('/:id', parentController.getParentById);

// GET /api/parents – xem tất cả phụ huynh
router.get('/', parentController.getAllParents);

module.exports = router; 