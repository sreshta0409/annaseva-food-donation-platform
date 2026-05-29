# Akshaya Patra – Online Food Donation Platform

An online, role-based food redistribution platform designed to bridge the gap between excess food sources (restaurants, event caterers, hotels) and organizations that feed the needy (NGOs, orphanages, old age homes), facilitated by volunteer delivery networks.

---

## 🌟 Project Overview

**Akshaya Patra** (meaning "the inexhaustible vessel") is a smart full-stack web application designed to reduce food waste and combat hunger. The platform allows food donors to post details about surplus food. Local NGOs receive instant visibility of these postings and can claim them. Registered volunteers are assigned delivery logistics to transport the food safely and efficiently.

---

## ⚙️ System Architecture

The application is built using a standard **Three-Tier Architecture** ensuring high scalability, maintainability, and clean separation of concerns.

```
          Frontend (React + Vite)
                     ↓
      Backend API (Node.js + Express)
                     ↓
               MySQL Database
```

*   **Presentation Layer (Client):** Single-page React application powered by Vite, utilizing responsive Vanilla CSS and interactive mapping components.
*   **Application Layer (Server):** Node.js runtime with Express framework hosting RESTful API endpoints for business logic, authentication, and database mapping.
*   **Data Layer (Database):** A relational MySQL schema structured with indexes, foreign keys, and integrity constraints for secure and reliable storage.

---

## 🚀 Key Features

*   **Multi-Role Authentication & Access Control:** Dedicated dashboards and functionalities for **Donors**, **NGOs**, **Volunteers**, and **Admins**.
*   **Surplus Listings (Donor):** Easy-to-use form to list excess food with quantity metrics, descriptions, photo uploads, and expiration counters.
*   **Live Claim System (NGO):** Real-time feed of available local donations with a request system to declare demand for hungry groups.
*   **Logistics Dispatch (Volunteer):** Interactive map-based route planning, delivery tasks management, and step-by-step progress status updates (Assigned $\rightarrow$ In Transit $\rightarrow$ Completed).
*   **Admin Reporting Board:** Central panel to monitor total food saved (in kg), track deliveries, and manage verified users.

---

## 🛠️ Tech Stack

| Tier | Technology | Description |
| :--- | :--- | :--- |
| **Frontend** | React (v19.x) | Component-driven user interface development |
| **Frontend Tooling** | Vite | Next-generation build tool and dev server |
| **Routing** | React Router DOM | Client-side page navigation |
| **Map Rendering** | Leaflet & React Leaflet | Interactive coordinate maps for food tracking |
| **Styling** | Vanilla CSS3 | Dynamic grids, flexboxes, and micro-animations |
| **Backend Framework** | Node.js / Express | Server hosting RESTful JSON endpoints |
| **Database Connector** | mysql2 (promise-pool) | Relational SQL connection pool driver |
| **Database** | MySQL | Data layer with referential integrity constraints |

---

## 📁 Folder Structure

The project repository structure is organized into separate modules for easy deployment:

```
annaseva-food-donation-platform/
│
├── client/                 # Frontend (React + Vite)
│   ├── public/             # Static public assets
│   └── src/
│       ├── assets/         # App logos and images
│       ├── components/     # Reusable UI components (Navbar, Footer, Buttons, etc.)
│       ├── pages/          # Main dashboard page views (Home, Login, NGO, Donor, etc.)
│       ├── layouts/        # Page shell wraps (Header, Sidebar layouts) [Placeholder]
│       ├── routes/         # Navigation routing managers [Placeholder]
│       ├── services/       # API call handlers [Placeholder]
│       ├── hooks/          # Custom react state hooks [Placeholder]
│       ├── styles/         # Global stylesheets (index.css, App.css)
│       └── App.jsx         # App router configuration
│
├── server/                 # Backend (Node.js + Express)
│   ├── config/             # DB connection pool configurations
│   ├── controllers/        # Route controllers (Auth, Donations, Deliveries, Requests logic)
│   ├── routes/             # Express routing middleware files
│   ├── models/             # Schema-less query blueprints [Placeholder]
│   ├── middleware/         # Auth/Admin guard middleware [Placeholder]
│   ├── utils/              # Helper utilities [Placeholder]
│   └── uploads/            # Temporary directory for donation image uploads
│
├── database/               # SQL Database resources
│   ├── schema.sql          # Tables, structure, and indexes definition
│   ├── sample_data.sql     # Seed mock records for simulation
│   └── er-diagram.png      # Entity-Relationship diagram representation
│
├── screenshots/            # Visual presentation screenshots
├── docs/                   # Extended project document specifications
├── README.md               # Principal documentation guide
├── .gitignore              # Global git ignore configurations
└── LICENSE                 # Open-source MIT License
```

---

## 📋 API Modules

### 🔑 Authentication (`/api/auth`)
*   `POST /register` - Registers a new user account (donor/ngo/volunteer/admin).
*   `POST /login` - Verifies login credentials and establishes a session.
*   `GET /profile/:id` - Retrieves a user's detailed information.

### 🍎 Food Donations (`/api/donations`)
*   `POST /` - Publishes a new surplus food donation.
*   `GET /available` - Fetches all listings currently marked as `available`.
*   `GET /donor/:id` - Retrieves all historical listings posted by a specific donor.

### 🏫 NGO Requests (`/api/requests`)
*   `POST /` - Raises a new food request based on localized demand.
*   `GET /pending` - Lists all unfulfilled food requests.

### 🚚 Deliveries (`/api/deliveries`)
*   `POST /` - Pairs an available food donation with an active volunteer dispatcher.
*   `PUT /:id/status` - Updates transit tracking milestones (`assigned` $\rightarrow$ `in_transit` $\rightarrow$ `completed`).
*   `GET /volunteer/:id` - Fetches deliveries currently queued for a volunteer.

---

## 🛠️ Environment Variables Setup

Configure the backend database credentials. Create a `.env` file inside the `server/` directory:

```env
PORT=5000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=akshaya_patra_db
NODE_ENV=development
```

---

## 🚀 Installation & Local Execution

### Prerequisites
*   Node.js (v18.x or above) installed.
*   MySQL Server running locally.

### Step 1: Database Setup
1.  Open your MySQL Command Line or tool (e.g., MySQL Workbench, phpMyAdmin).
2.  Import the schema:
    ```bash
    mysql -u root -p < database/schema.sql
    ```
3.  Load sample seed records:
    ```bash
    mysql -u root -p < database/sample_data.sql
    ```

### Step 2: Backend Setup
1.  Navigate to the `server/` folder:
    ```bash
    cd server
    ```
2.  Install required packages:
    ```bash
    npm install
    ```
3.  Start the development server using nodemon:
    ```bash
    npm run dev
    ```

### Step 3: Frontend Setup
1.  Navigate to the `client/` folder:
    ```bash
    cd ../client
    ```
2.  Install dependencies:
    ```bash
    npm install
    ```
3.  Launch the Vite server:
    ```bash
    npm run dev
    ```
4.  Open your browser and visit: `http://localhost:5173`

---

## 🔮 Future Enhancements

We aim to extend this platform to enterprise standards in future updates:
*   **AI-Based Demand Prediction:** Analyze historical donation data to predict times of food excess and pre-route volunteers.
*   **Real-time Delivery GPS Tracking:** Integrations with Google Maps API and WebSockets to trace the volunteer's location live on a map.
*   **SMS & Email Notifications:** Automated alerts using Twilio and Nodemailer to notify NGOs when food is available within a 5km radius.
*   **Cloud Deployment:** Containerization using Docker and scaling with AWS EC2 and RDS instances.
*   **Native Mobile Application:** Cross-platform app using React Native for ease of use by on-road volunteers.

---

## 📄 License

Distributed under the MIT License. See `LICENSE` for details.

---

## 👤 Author

Developed for BTech DBMS Project Evaluation.
*   **Project Name:** Akshaya Patra – Online Food Donation Platform
*   **Rebranded From:** AnnaSeva
