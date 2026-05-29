const express = require('express');
const router = express.Router();
const deliveryController = require('../controllers/deliveryController');

// POST /api/deliveries - Assign delivery task to volunteer
router.post('/', deliveryController.assignDelivery);

// PUT /api/deliveries/:id/status - Update transit status (assigned, in_transit, completed)
router.put('/:id/status', deliveryController.updateStatus);

// GET /api/deliveries/volunteer/:id - Fetch active assigned delivery tasks
router.get('/volunteer/:id', deliveryController.getVolunteerDeliveries);

module.exports = router;
