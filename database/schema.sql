-- Create Database
CREATE DATABASE IF NOT EXISTS akshaya_patra_db;
USE akshaya_patra_db;

-- 1. Create Users Table
CREATE TABLE IF NOT EXISTS users (
    user_id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(150) NOT NULL UNIQUE,
    phone_number VARCHAR(15) NOT NULL,
    role ENUM('donor', 'ngo', 'volunteer', 'admin') NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    address TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_user_email (email),
    INDEX idx_user_role (role)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 2. Create Food_Donations Table
CREATE TABLE IF NOT EXISTS food_donations (
    donation_id INT AUTO_INCREMENT PRIMARY KEY,
    donor_id INT NOT NULL,
    food_description VARCHAR(255) NOT NULL,
    quantity_kg DECIMAL(5,2) NOT NULL,
    expiry_time DATETIME NOT NULL,
    status ENUM('available', 'assigned', 'picked_up', 'delivered') DEFAULT 'available',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (donor_id) REFERENCES users(user_id) ON DELETE CASCADE,
    INDEX idx_donation_donor (donor_id),
    INDEX idx_donation_status (status)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 3. Create NGO_Requests Table
CREATE TABLE IF NOT EXISTS ngo_requests (
    request_id INT AUTO_INCREMENT PRIMARY KEY,
    ngo_id INT NOT NULL,
    required_food_type VARCHAR(255) NOT NULL,
    people_to_feed INT NOT NULL,
    status ENUM('pending', 'fulfilled') DEFAULT 'pending',
    request_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (ngo_id) REFERENCES users(user_id) ON DELETE CASCADE,
    INDEX idx_request_ngo (ngo_id),
    INDEX idx_request_status (status)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 4. Create Deliveries Table
CREATE TABLE IF NOT EXISTS deliveries (
    delivery_id INT AUTO_INCREMENT PRIMARY KEY,
    donation_id INT UNIQUE NOT NULL,
    volunteer_id INT,
    pickup_time DATETIME,
    delivery_time DATETIME,
    delivery_status ENUM('assigned', 'in_transit', 'completed') DEFAULT 'assigned',
    FOREIGN KEY (donation_id) REFERENCES food_donations(donation_id) ON DELETE CASCADE,
    FOREIGN KEY (volunteer_id) REFERENCES users(user_id) ON DELETE SET NULL,
    INDEX idx_delivery_volunteer (volunteer_id),
    INDEX idx_delivery_status (delivery_status)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
