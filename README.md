# MediCare — MERN Stack Healthcare Appointment System

A student-friendly MERN project with a React/Vite frontend, Express API, MongoDB database, doctor login, doctor directory, service directory, doctor appointment requests, service bookings, appointment lookup by mobile number, and a doctor dashboard.

## Requirements
- Node.js 18.18+ (Node 20 LTS recommended)
- MongoDB Community Server running locally OR a MongoDB Atlas connection string
- Internet access for the first `npm install`

## 1. Configure MongoDB and backend
1. Install/start MongoDB locally, or create a free MongoDB Atlas cluster.
2. Open the `backend` folder.
3. Copy `.env.example` to `.env`.
4. In `.env`, set `MONGO_URI` to your MongoDB connection string. For local MongoDB use `mongodb://127.0.0.1:27017/medicare`.
5. Set `JWT_SECRET` to a long private string. Do not share your `.env` file.
6. Open PowerShell in the `backend` folder and run:

   ```powershell
   npm install
   npm run seed
   npm run dev
   ```

The API should report MongoDB connected and run at `http://localhost:4000`.

## 2. Configure and run frontend
1. Open a second PowerShell window in the `frontend` folder.
2. Run:

   ```powershell
   npm install
   npm run dev
   ```
3. Open `http://localhost:5173` in your browser.

The frontend uses `http://localhost:4000/api` by default. If your backend uses another URL, copy `frontend/.env.example` to `frontend/.env` and change `VITE_API_URL`.

## Demo doctor account
- Email: `dr1@gmail.com`
- Password: `123456`

The demo doctor account is created by `npm run seed`. Seed only inserts sample doctors/services when those collections are empty. Change demo credentials before any real deployment.

## Main routes
- `/` — home
- `/doctors` — doctor directory
- `/services` — healthcare services
- `/appointments` — look up appointments using the booking mobile number
- `/doctor-login` — doctor login
- `/doctor-dashboard` — authenticated doctor appointment management

## API overview
- `GET /api/health`
- `GET /api/doctors`, `GET /api/doctors/:id`, `POST /api/doctors`, `PUT /api/doctors/:id`
- `POST /api/auth/doctor-login`, `GET /api/doctor/me`
- `GET /api/services`, `GET /api/services/:id`, `POST/PUT/DELETE /api/services`
- `POST /api/appointments`, `GET /api/appointments`, `GET /api/appointments/mine/:mobile`, `PATCH /api/appointments/:id/status`
- `POST /api/service-appointments`, `GET /api/service-appointments/mine/:mobile`

## Notes
- This is a learning/demo application, not a production-ready medical records system.
- No real online payment gateway is connected. Choosing Online is only stored as a payment preference.
- Appointment requests are stored in MongoDB with Pending status. The doctor can update appointment status from the doctor dashboard.
- Patient appointment lookup uses mobile number only for demo convenience. A production app needs stronger identity verification, privacy controls, validation, rate limiting, HTTPS, audit logs, and secure patient access.
- Existing source archive contained incomplete frontend files. This replacement version reuses the original MediCare asset folder but implements a clean, connected application. It does not promise pixel-perfect restoration of every original page.
