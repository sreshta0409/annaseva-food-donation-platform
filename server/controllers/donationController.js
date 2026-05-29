const db = require('../config/db');

/**
 * Create a new food donation listing
 * POST /api/donations
 */
exports.createDonation = async (req, res) => {
  const { donor_id, food_description, quantity_kg, expiry_time } = req.body;

  if (!donor_id || !food_description || !quantity_kg || !expiry_time) {
    return res.status(400).json({
      success: false,
      message: 'Please provide donor_id, food_description, quantity_kg, and expiry_time.'
    });
  }

  try {
    const sql = `
      INSERT INTO food_donations (donor_id, food_description, quantity_kg, expiry_time, status) 
      VALUES (?, ?, ?, ?, 'available')
    `;
    const [result] = await db.execute(sql, [donor_id, food_description, quantity_kg, expiry_time]);

    return res.status(201).json({
      success: true,
      message: 'Food donation listing created successfully!',
      donationId: result.insertId
    });
  } catch (error) {
    console.error('Create donation error:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to create donation listing.',
      error: error.message
    });
  }
};

/**
 * Get all available donations
 * GET /api/donations/available
 */
exports.getAvailableDonations = async (req, res) => {
  try {
    const sql = `
      SELECT d.*, u.name AS donor_name, u.phone_number AS donor_phone
      FROM food_donations d
      JOIN users u ON d.donor_id = u.user_id
      WHERE d.status = 'available'
      ORDER BY d.created_at DESC
    `;
    const [donations] = await db.execute(sql);

    return res.status(200).json({
      success: true,
      donations
    });
  } catch (error) {
    console.error('Fetch available donations error:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to retrieve available donations.',
      error: error.message
    });
  }
};

/**
 * Get donations by a specific donor
 * GET /api/donations/donor/:id
 */
exports.getDonorDonations = async (req, res) => {
  const donorId = req.params.id;

  try {
    const sql = 'SELECT * FROM food_donations WHERE donor_id = ? ORDER BY created_at DESC';
    const [donations] = await db.execute(sql, [donorId]);

    return res.status(200).json({
      success: true,
      donations
    });
  } catch (error) {
    console.error('Fetch donor donations error:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to retrieve donor history.',
      error: error.message
    });
  }
};
