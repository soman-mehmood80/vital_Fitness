# VitalFit

A full-stack fitness web app (React + Vite frontend, Node/Express + MongoDB backend).

## Project Structure

- `frontend/` - React (Vite) app
- `backend/` - Express API

## Setup

### 1) Backend

```bash
cd backend
npm install
```

Create a `.env` file in `backend/` (you can copy from `.env.example`):

```env
PORT=3000
MONGO_URI=your_mongodb_connection_string
SECRET_KEY=replace_with_a_long_random_secret_min_32_chars
FRONTEND_URL=http://localhost:5173

# Optional (for email verification/reset emails)
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=465
EMAIL_USER=
EMAIL_PASS=
```

Run backend:

```bash
npm run dev
```

### 2) Frontend

```bash
cd frontend
npm install
npm run dev
```

Frontend runs on `http://localhost:5173` and backend on `http://localhost:3000` by default.

## Login Notes

- If email credentials are not configured, signup/login will work without email verification (local/dev convenience).
- If email is configured, users must verify their email before login.

## Build

```bash
cd frontend
npm run build
```
