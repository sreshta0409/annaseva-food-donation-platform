const db = require('../config/db');

/**
 * Raise a food requirement request (NGO)
 * POST /api/requests
 */
exports.createRequest = async (req, res) => {
  const { ngo_id, required_food_type, people_to_feed } = req.body;

  if (!ngo_id || !required_food_type || !people_to_feed) {
    return res.status(400).json({
      success: false,
      message: 'Please provide ngo_id, required_food_type, and people_to_feed count.'
    });
  }

  try {
    const sql = `
      INSERT INTO ngo_requests (ngo_id, required_food_type, people_to_feed, status) 
      VALUES (?, ?, ?, 'pending')
    `;
    const [result] = await db.execute(sql, [ngo_id, required_food_type, people_to_feed]);

    return res.status(201).json({
      success: true,
      message: 'Food request created successfully!',
      requestId: result.insertId
    });
  } catch (error) {
    console.error('Create request error:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to create food request.',
      error: error.message
    });
  }
};

/**
 * Get all active/pending food requests
 * GET /api/requests/pending
 */
exports.getPendingRequests = async (req, res) => {
  try {
    const sql = `
      SELECT r.*, u.name AS ngo_name, u.address AS ngo_address
      FROM ngo_requests r
      JOIN users u ON r.ngo_id = u.user_id
      WHERE r.status = 'pending'
      ORDER BY r.request_date DESC
    `;
    const [requests] = await db.execute(sql);

    return res.status(200).json({
      success: true,
      requests
    });
  } catch (error) {
    console.error('Fetch pending requests error:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to retrieve active requests.',
      error: error.message
    });
  }
};
