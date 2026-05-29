const express = require('express');
const router = express.Router();
const donationController = require('../controllers/donationController');

// POST /api/donations - Create donation listing
router.post('/', donationController.createDonation);

// GET /api/donations/available - Fetch all active donations
router.get('/available', donationController.getAvailableDonations);

// GET /api/donations/donor/:id - Get specific donor history
router.get('/donor/:id', donationController.getDonorDonations);

module.exports = router;
