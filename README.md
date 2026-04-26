# MERN Auth

Full-stack MERN authentication app with a React + Vite frontend and an Express + MongoDB backend.

## Project Overview

- `client` contains the React app, UI pages, and frontend auth flow.
- `server` contains the REST API, MongoDB connection, authentication logic, and email services.

## Features

- User registration and login
- Email verification with OTP
- Password reset with OTP
- Protected user session and profile data
- JWT-based auth with HTTP-only cookies

## Folder Structure

- `client/` - frontend app
- `server/` - backend API
- `client/README.md` - frontend-specific setup and routes
- `server/README.md` - backend-specific setup and API routes

## Prerequisites

- Node.js
- npm
- MongoDB connection string
- SMTP credentials for email sending

## Setup

### 1. Install Dependencies

Run this in both folders:

```bash
cd client
npm install

cd ../server
npm install
```

### 2. Configure Environment Variables

Create a `.env` file in `client`:

```env
VITE_BACKEND_URL=http://localhost:4000
```

Create a `.env` file in `server`:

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

### 3. Start the App

Open two terminals:

```bash
cd server
npm run start
```

```bash
cd client
npm run dev
```

## Available Scripts

### Client

- `npm run dev` - start the Vite development server
- `npm run build` - build the frontend for production
- `npm run preview` - preview the production build
- `npm run lint` - run ESLint

### Server

- `npm run start` - start the backend with nodemon

## API Summary

### Auth Routes

- `POST /api/auth/register`
- `POST /api/auth/login`
- `POST /api/auth/logout`
- `POST /api/auth/send-verify-otp`
- `POST /api/auth/verify-account`
- `GET /api/auth/is-auth`
- `POST /api/auth/send-reset-otp`
- `POST /api/auth/reset-password`

### User Routes

- `GET /api/user/data`

## Notes

- Keep the client and server `.env` files local and do not commit them.
- Make sure `CLIENT_URL` matches the frontend URL and `VITE_BACKEND_URL` matches the backend URL.
- For more details, see [client/README.md](client/README.md) and [server/README.md](server/README.md).