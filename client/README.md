# MERN Auth Client

Frontend for the MERN Auth project. It is built with React, Vite, React Router, Axios, and Tailwind CSS.

## Features

- Login and registration flow
- Email verification page
- Password reset flow
- API communication with the backend

## Setup

1. Install dependencies:

```bash
npm install
```

2. Create a `.env` file in the `client` folder:

```env
VITE_BACKEND_URL=http://localhost:4000
```

3. Start the development server:

```bash
npm run dev
```

## Available Scripts

- `npm run dev` - start the Vite dev server
- `npm run build` - build the production bundle
- `npm run preview` - preview the production build locally
- `npm run lint` - run ESLint checks

## Project Structure

- `src/components` - shared UI components
- `src/context` - app context and API state
- `src/pages` - page-level screens
- `src/assets` - static assets and helper exports

## Backend Routes Used

The client talks to these backend endpoints through `VITE_BACKEND_URL`:

- `POST /api/auth/register` - create a new account
- `POST /api/auth/login` - login with email and password
- `POST /api/auth/logout` - log out the current user
- `GET /api/auth/is-auth` - check the current auth session
- `GET /api/user/data` - fetch protected user data
- `POST /api/auth/send-verify-otp` - send verification OTP
- `POST /api/auth/verify-account` - verify the account with OTP
- `POST /api/auth/send-reset-otp` - send password reset OTP
- `POST /api/auth/reset-password` - reset the password with OTP

## Notes

- Keep `VITE_BACKEND_URL` aligned with the backend server URL.
- The client `.env` file is ignored by Git and should stay local.
