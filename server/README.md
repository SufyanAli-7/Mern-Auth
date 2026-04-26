# MERN Auth Server

Backend API for the MERN Auth project. It uses Express, MongoDB, JWT, cookies, and Nodemailer for authentication and email flows.

## Features

- User registration and login
- Email verification
- Password reset
- JWT-based protected routes
- MongoDB persistence

## Setup

1. Install dependencies:

```bash
npm install
```

2. Create a `.env` file in the `server` folder:

```env
PORT=4000
CLIENT_URL=http://localhost:5173
MONGODB_URI=mongodb://127.0.0.1:27017
JWT_SECRET=your_jwt_secret
SMTP_USER=your_smtp_username
SMTP_PASS=your_smtp_password
SENDER_EMAIL=your_verified_sender_email
NODE_ENV=development
```

3. Start the server:

```bash
npm run start
```

## Environment Variables

- `PORT` - server port, defaults to `4000`
- `CLIENT_URL` - frontend origin allowed by CORS
- `MONGODB_URI` - MongoDB connection string base
- `JWT_SECRET` - secret used to sign and verify tokens
- `SMTP_USER` - SMTP username for Nodemailer
- `SMTP_PASS` - SMTP password for Nodemailer
- `SENDER_EMAIL` - sender address used in verification and reset emails
- `NODE_ENV` - controls cookie security options

## API Routes

- `GET /` - health check

### Auth Routes

- `POST /api/auth/register` - register a new user
- `POST /api/auth/login` - login an existing user
- `POST /api/auth/logout` - logout the current user
- `POST /api/auth/send-verify-otp` - send email verification OTP
- `POST /api/auth/verify-account` - verify account using OTP
- `GET /api/auth/is-auth` - check if the user is authenticated
- `POST /api/auth/send-reset-otp` - send password reset OTP
- `POST /api/auth/reset-password` - reset password using OTP

### User Routes

- `GET /api/user/data` - get protected user data

## Notes

- MongoDB connection is initialized from `config/mongodb.js`.
- Email transport is configured in `config/nodemailer.js`.
- The server `.env` file is ignored by Git and should stay local.