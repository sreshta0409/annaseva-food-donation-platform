USE akshaya_patra_db;

-- Clear existing data (in reverse order of dependencies)
SET FOREIGN_KEY_CHECKS = 0;
TRUNCATE TABLE deliveries;
TRUNCATE TABLE ngo_requests;
TRUNCATE TABLE food_donations;
TRUNCATE TABLE users;
SET FOREIGN_KEY_CHECKS = 1;

-- 1. Insert Sample Users (Donors, NGOs, Volunteers, Admin)
-- Passwords in plain text for demonstration/mock purposes
INSERT INTO users (user_id, name, email, phone_number, role, password_hash, address) VALUES
(1, 'Sheraton Grand Restaurant', 'sheraton.grand@example.com', '+919876543210', 'donor', 'sheraton123', 'Rajajinagar, Malleshwaram, Bengaluru, Karnataka 560055'),
(2, 'Green Valley Event Caterers', 'greenvalley@example.com', '+919988776655', 'donor', 'valley456', 'HSR Layout, Sector 3, Bengaluru, Karnataka 560102'),
(3, 'Rotary Club Food Kitchen', 'rotary.kitchen@example.com', '+919123456789', 'donor', 'rotary789', 'Indiranagar, 100ft Road, Bengaluru, Karnataka 560038'),

(4, 'Ashraya Child Orphanage', 'contact@ashraya.org', '+918023456789', 'ngo', 'ashraya123', 'Whitefield, Outer Ring Rd, Bengaluru, Karnataka 560066'),
(5, 'Sneha Care Senior Home', 'info@snehacare.org', '+918076543210', 'ngo', 'sneha456', 'Bannerghatta Road, Bengaluru, Karnataka 560076'),
(6, 'Rise Against Hunger NGO', 'bengaluru@riseagainsthunger.org', '+918099887766', 'ngo', 'rise789', 'Koramangala, 5th Block, Bengaluru, Karnataka 560095'),

(7, 'Amit Verma', 'amit.verma@example.com', '+919845012345', 'volunteer', 'amit123', 'Jayanagar, 4th Block, Bengaluru, Karnataka 560011'),
(8, 'Priya Nair', 'priya.nair@example.com', '+919845054321', 'volunteer', 'priya456', 'Electronic City, Phase 1, Bengaluru, Karnataka 560100'),
(9, 'Rahul Sharma', 'rahul.sharma@example.com', '+919740011223', 'volunteer', 'rahul789', 'Hebbal, Outer Ring Rd, Bengaluru, Karnataka 560024'),

(10, 'Akshaya Patra Admin', 'admin@akshayapatra.org', '+919900112233', 'admin', 'adminpass', 'Akshaya Patra Foundation, HK Hill, Bengaluru, Karnataka 560010');

-- 2. Insert Sample Food Donations
-- Note: Expiry times are set in the future relative to typical baseline times
INSERT INTO food_donations (donation_id, donor_id, food_description, quantity_kg, expiry_time, status) VALUES
(1, 1, 'Vegetable Biryani, Raita & Gulab Jamun (Serves 50 people)', 25.00, DATE_ADD(NOW(), INTERVAL 6 HOUR), 'available'),
(2, 2, 'Roti, Paneer Butter Masala & Dal Tadka (Serves 30 people)', 15.00, DATE_ADD(NOW(), INTERVAL 4 HOUR), 'assigned'),
(3, 3, 'Fresh Wheat Bread and Butter packages (60 loaves)', 18.00, DATE_ADD(NOW(), INTERVAL 24 HOUR), 'picked_up'),
(4, 1, 'Mixed Fruit Custard Desserts (Serves 40 people)', 10.00, DATE_ADD(NOW(), INTERVAL 3 HOUR), 'delivered');

-- 3. Insert Sample NGO Food Requests
INSERT INTO ngo_requests (request_id, ngo_id, required_food_type, people_to_feed, status) VALUES
(1, 4, 'Cooked Rice, Dal, and Vegetables', 60, 'pending'),
(2, 5, 'Soft Cooked Meals / Khichdi suitable for seniors', 30, 'fulfilled'),
(3, 6, 'Any dry food packages or grains', 100, 'pending');

-- 4. Insert Sample Deliveries
-- Maps delivery records corresponding to donations 2, 3, and 4
INSERT INTO deliveries (delivery_id, donation_id, volunteer_id, pickup_time, delivery_time, delivery_status) VALUES
(1, 2, 7, NULL, NULL, 'assigned'),
(2, 3, 8, DATE_SUB(NOW(), INTERVAL 1 HOUR), NULL, 'in_transit'),
(3, 4, 9, DATE_SUB(NOW(), INTERVAL 2 HOUR), DATE_SUB(NOW(), INTERVAL 30 MINUTE), 'completed');
