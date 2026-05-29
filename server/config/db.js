const mysql = require('mysql2/promise');
require('dotenv').config();

// Create the connection pool
const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'akshaya_patra_db',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

// Test Connection Helper (useful for verifying DB setup on launch)
async function testConnection() {
  try {
    const connection = await pool.getConnection();
    console.log('Database connected successfully to MySQL.');
    connection.release();
  } catch (error) {
    console.error('Database connection failed:', error.message);
  }
}

// Only test connection if not in production test mode
if (process.env.NODE_ENV !== 'test') {
  testConnection();
}

module.exports = pool;
