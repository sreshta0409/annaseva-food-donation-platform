const db = require('../config/db');

/**
 * Register a new user
 * POST /api/auth/register
 */
exports.register = async (req, res) => {
  const { name, email, phone_number, role, password, address } = req.body;

  if (!name || !email || !phone_number || !role || !password) {
    return res.status(400).json({
      success: false,
      message: 'Please provide name, email, phone number, role, and password.'
    });
  }

  try {
    // Check if email already exists
    const [existingUsers] = await db.execute('SELECT user_id FROM users WHERE email = ?', [email]);
    if (existingUsers.length > 0) {
      return res.status(409).json({
        success: false,
        message: 'A user with this email address already exists.'
      });
    }

    // Insert new user (Note: In production, password should be hashed with bcrypt)
    const sql = `
      INSERT INTO users (name, email, phone_number, role, password_hash, address) 
      VALUES (?, ?, ?, ?, ?, ?)
    `;
    const [result] = await db.execute(sql, [name, email, phone_number, role, password, address || '']);

    return res.status(201).json({
      success: true,
      message: 'User registered successfully!',
      userId: result.insertId
    });
  } catch (error) {
    console.error('Registration error:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to register user.',
      error: error.message
    });
  }
};

/**
 * Login user
 * POST /api/auth/login
 */
exports.login = async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({
      success: false,
      message: 'Please provide email and password.'
    });
  }

  try {
    // Fetch user by email
    const [users] = await db.execute('SELECT * FROM users WHERE email = ?', [email]);
    if (users.length === 0) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password.'
      });
    }

    const user = users[0];

    // Simple plain-text comparison for demo purposes (Hash verification in production)
    if (user.password_hash !== password) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password.'
      });
    }

    // Success response (excluding password hash)
    const { password_hash, ...userProfile } = user;

    return res.status(200).json({
      success: true,
      message: 'Logged in successfully!',
      user: userProfile
    });
  } catch (error) {
    console.error('Login error:', error);
    return res.status(500).json({
      success: false,
      message: 'An error occurred during login.',
      error: error.message
    });
  }
};

/**
 * Get User Profile
 * GET /api/auth/profile/:id
 */
exports.getProfile = async (req, res) => {
  const userId = req.params.id;

  try {
    const [users] = await db.execute('SELECT user_id, name, email, phone_number, role, address FROM users WHERE user_id = ?', [userId]);
    if (users.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'User not found.'
      });
    }

    return res.status(200).json({
      success: true,
      user: users[0]
    });
  } catch (error) {
    console.error('Fetch profile error:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to fetch user profile.',
      error: error.message
    });
  }
};
