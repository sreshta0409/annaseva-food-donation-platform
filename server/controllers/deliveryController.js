const db = require('../config/db');

/**
 * Assign a volunteer to a delivery task
 * POST /api/deliveries
 */
exports.assignDelivery = async (req, res) => {
  const { donation_id, volunteer_id } = req.body;

  if (!donation_id || !volunteer_id) {
    return res.status(400).json({
      success: false,
      message: 'Please provide donation_id and volunteer_id.'
    });
  }

  try {
    // Verify if donation exists and is available
    const [donations] = await db.execute('SELECT status FROM food_donations WHERE donation_id = ?', [donation_id]);
    if (donations.length === 0) {
      return res.status(404).json({ success: false, message: 'Food donation listing not found.' });
    }
    
    if (donations[0].status !== 'available') {
      return res.status(400).json({ success: false, message: 'This donation is already claimed or assigned.' });
    }

    // Insert delivery record
    const insertSql = `
      INSERT INTO deliveries (donation_id, volunteer_id, delivery_status) 
      VALUES (?, ?, 'assigned')
    `;
    const [result] = await db.execute(insertSql, [donation_id, volunteer_id]);

    // Update food donation status to assigned
    await db.execute('UPDATE food_donations SET status = \'assigned\' WHERE donation_id = ?', [donation_id]);

    return res.status(201).json({
      success: true,
      message: 'Delivery assigned to volunteer successfully!',
      deliveryId: result.insertId
    });
  } catch (error) {
    console.error('Assign delivery error:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to assign delivery task.',
      error: error.message
    });
  }
};

/**
 * Update delivery status (e.g. in_transit, completed)
 * PUT /api/deliveries/:id/status
 */
exports.updateStatus = async (req, res) => {
  const deliveryId = req.params.id;
  const { status } = req.body; // 'assigned', 'in_transit', 'completed'

  if (!status) {
    return res.status(400).json({ success: false, message: 'Please provide a status.' });
  }

  try {
    // Get delivery details
    const [deliveries] = await db.execute('SELECT donation_id FROM deliveries WHERE delivery_id = ?', [deliveryId]);
    if (deliveries.length === 0) {
      return res.status(404).json({ success: false, message: 'Delivery record not found.' });
    }

    const donationId = deliveries[0].donation_id;
    
    let updateFields = 'delivery_status = ?';
    const params = [status];

    if (status === 'in_transit') {
      updateFields += ', pickup_time = NOW()';
    } else if (status === 'completed') {
      updateFields += ', delivery_time = NOW()';
    }

    params.push(deliveryId);

    // Update Deliveries
    const updateSql = `UPDATE deliveries SET ${updateFields} WHERE delivery_id = ?`;
    await db.execute(updateSql, params);

    // Update Food_Donations matching status
    let donationStatus = 'assigned';
    if (status === 'in_transit') donationStatus = 'picked_up';
    if (status === 'completed') donationStatus = 'delivered';

    await db.execute('UPDATE food_donations SET status = ? WHERE donation_id = ?', [donationStatus, donationId]);

    return res.status(200).json({
      success: true,
      message: `Delivery status updated to ${status} successfully!`
    });
  } catch (error) {
    console.error('Update status error:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to update delivery status.',
      error: error.message
    });
  }
};

/**
 * Get active deliveries for a specific volunteer
 * GET /api/deliveries/volunteer/:id
 */
exports.getVolunteerDeliveries = async (req, res) => {
  const volunteerId = req.params.id;

  try {
    const sql = `
      SELECT del.*, f.food_description, f.quantity_kg, f.status AS food_status,
             donor.name AS donor_name, donor.address AS donor_address, donor.phone_number AS donor_phone
      FROM deliveries del
      JOIN food_donations f ON del.donation_id = f.donation_id
      JOIN users donor ON f.donor_id = donor.user_id
      WHERE del.volunteer_id = ? AND del.delivery_status != 'completed'
    `;
    const [deliveries] = await db.execute(sql, [volunteerId]);

    return res.status(200).json({
      success: true,
      deliveries
    });
  } catch (error) {
    console.error('Fetch volunteer deliveries error:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to retrieve volunteer tasks.',
      error: error.message
    });
  }
};
