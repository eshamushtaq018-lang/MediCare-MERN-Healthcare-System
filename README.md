# MediCare – Healthcare Management System

A full-stack healthcare appointment management platform built with the MERN stack. MediCare connects patients and healthcare professionals through doctor discovery, appointment booking, healthcare services, and doctor-side appointment management.





\


## Overview

MediCare is a MERN-based healthcare management application designed to simplify the process of finding doctors, requesting appointments, and managing healthcare services.

The application provides separate functionality for patients and doctors, with a React frontend, Express.js REST API, and MongoDB database.

## Key Features

### Patient Features

- Browse available doctors and their specializations.
- View healthcare services.
- Request doctor appointments.
- Book healthcare services.
- Look up appointments using a registered mobile number.
- View appointment status.

### Doctor Features

- Secure doctor login.
- Doctor dashboard.
- View appointment requests.
- Manage appointment statuses.

### Backend Features

- RESTful API architecture.
- MongoDB database integration.
- JWT-based authentication.
- Doctor and service management.
- Appointment and service booking APIs.

## Technology Stack

| Technology | Purpose              |
| ---------- | -------------------- |
| React.js   | Frontend development |
| Vite       | Frontend build tool  |
| Node.js    | JavaScript runtime   |
| Express.js | Backend framework    |
| MongoDB    | Database             |
| Mongoose   | Database modeling    |
| JWT        | Authentication       |

## Project Structure

```text
MediCare-MERN-Healthcare-System/
│
├── backend/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── .env.example
│   ├── package.json
│   ├── seed.js
│   └── server.js
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── style.css
│   ├── .env.example
│   ├── package.json
│   └── vite.config.js
│
├── .gitignore
├── package.json
└── README.md
```

## Getting Started

Follow these instructions to run the project locally.

### Prerequisites

Make sure you have installed:

- Node.js (18.18 or later)
- npm
- MongoDB Community Server or MongoDB Atlas
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/eshamushtaq018-lang/MediCare-MERN-Healthcare-System.git
```

### 2. Backend Setup

```bash
cd MediCare-MERN-Healthcare-System/backend
```

Create your environment file:

```powershell
Copy-Item .env.example .env
```

Configure the `.env` file:

```env
PORT=4000
MONGO_URI=mongodb://127.0.0.1:27017/medicare
JWT_SECRET=your_private_random_secret
CLIENT_URL=http://localhost:5173
```

Install dependencies:

```bash
npm install
```

Seed the sample data:

```bash
npm run seed
```

Start the backend:

```bash
npm run dev
```

Backend API:

`http://localhost:4000`

### 3. Frontend Setup

Open a second terminal:

```bash
cd MediCare-MERN-Healthcare-System/frontend
```

Install dependencies:

```bash
npm install
```

If required, create the frontend environment file:

```powershell
Copy-Item .env.example .env
```

Configure the API URL if necessary:

```env
VITE_API_URL=http://localhost:4000/api
```

Start the frontend:

```bash
npm run dev
```

Open the application:

`http://localhost:5173`

## Demo Doctor Account

A sample doctor account is created through the database seed script.

| Field    | Demo Credentials                       |
| -------- | -------------------------------------- |
| Email    | [dr1@gmail.com](mailto\:dr1@gmail.com) |
| Password | 123456                                 |

**Note:** These are demonstration credentials only. Change them before any public deployment.

## Main Application Routes

| Route               | Description                   |
| ------------------- | ----------------------------- |
| `/`                 | Home page                     |
| `/doctors`          | Doctor directory              |
| `/services`         | Healthcare services           |
| `/appointments`     | Appointment lookup            |
| `/doctor-login`     | Doctor authentication         |
| `/doctor-dashboard` | Doctor appointment management |

## API Overview

| Method | Endpoint                       | Purpose                   |
| ------ | ------------------------------ | ------------------------- |
| GET    | `/api/health`                  | API health check          |
| GET    | `/api/doctors`                 | Get doctors               |
| GET    | `/api/doctors/:id`             | Get doctor details        |
| POST   | `/api/doctors`                 | Create doctor             |
| PUT    | `/api/doctors/:id`             | Update doctor             |
| POST   | `/api/auth/doctor-login`       | Doctor login              |
| GET    | `/api/doctor/me`               | Get authenticated doctor  |
| GET    | `/api/services`                | Get services              |
| POST   | `/api/services`                | Create service            |
| PUT    | `/api/services/:id`            | Update service            |
| DELETE | `/api/services/:id`            | Delete service            |
| POST   | `/api/appointments`            | Request appointment       |
| GET    | `/api/appointments`            | Get appointments          |
| PATCH  | `/api/appointments/:id/status` | Update appointment status |
| POST   | `/api/service-appointments`    | Book healthcare service   |

##

## Important Notes

- This is an educational/demo application, not a production-ready medical records system.
- No real online payment gateway is integrated.
- Appointment requests are stored with Pending status.
- Appointment lookup currently uses a mobile number for demonstration purposes.
- Production deployment requires stronger identity verification, privacy controls, input validation, rate limiting, HTTPS, and secure patient access.
- Never upload actual `.env` files, database credentials, or private secrets to GitHub.

## Future Improvements

- Online payment gateway integration.
- Email and SMS appointment notifications.
- Enhanced patient authentication.
- Improved role-based access control.
- Deployment and live hosting.

## Authors

**Esha Mushtaq**  
BS Digital Forensics & Cyber Security  
GitHub: [@eshamushtaq018-lang](https://github.com/eshamushtaq018-lang)

**Rimsha**  
BS Digital Forensics & Cyber Security  
GitHub: [@rimsha-a-yar](https://github.com/rimsha-a-yar)

---

If you find this project useful, consider giving the repository a ⭐.

**Repository:** [MediCare – MERN Healthcare Management System](https://github.com/eshamushtaq018-lang/MediCare-MERN-Healthcare-System)
