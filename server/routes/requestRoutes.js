const express = require('express');
const router = express.Router();
const requestController = require('../controllers/requestController');

// POST /api/requests - Create food request
router.post('/', requestController.createRequest);

// GET /api/requests/pending - Fetch active food requests
router.get('/pending', requestController.getPendingRequests);

module.exports = router;
