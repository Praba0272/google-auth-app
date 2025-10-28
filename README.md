# Next.js Google Authentication with Cookie-based Session

## Objective
Build a Next.js 14+ application that allows users to log in using Google Authentication (NextAuth.js).  
After login, store the user's email and session info in cookies, display the user's email on the Welcome page,  
and support Logout by clearing cookies.

## Tech Stack
- Next.js 14+
- NextAuth.js (Google OAuth)
- nookies (for cookies)
- Tailwind CSS (for UI)

## Features Implemented
- Google OAuth login page (/login)
- Cookie-based session management
- Welcome page (/welcome) showing user email from cookie
- Logout feature clears cookie and redirects to login
- Middleware for route protection
- Prevent logged-in users from accessing the login page
- SessionProvider setup for NextAuth

## Setup Instructions

1. Install dependencies
   npm install next-auth nookies react react-dom next
   npm install tailwindcss postcss autoprefixer
   npx tailwindcss init -p

2. Configure environment variables (.env.local)
   GOOGLE_CLIENT_ID=your-google-client-id
   GOOGLE_CLIENT_SECRET=your-google-client-secret
   NEXTAUTH_URL=http://localhost:3000
   NEXTAUTH_SECRET=your-random-secret

   To generate a secret:
   openssl rand -base64 32

   Add redirect URI in Google Cloud Console:
   http://localhost:3000/api/auth/callback/google

## How It Works

1. Login Flow
   - User visits /login
   - Clicks “Sign in with Google”
   - NextAuth handles Google OAuth
   - On success, cookie "user_email" is created
   - Redirects to /welcome

2. Welcome Page
   - Displays “Welcome, user@gmail.com”
   - Reads email from cookie (not from session)

3. Logout Flow
   - Clears "user_email" cookie
   - Redirects to /login

## Middleware Protection
- /welcome is protected (requires user_email cookie)
- /login is restricted if user already logged in
- Implemented in middleware.js

## Packages
- next-auth: Google OAuth
- nookies: Cookie management
- tailwindcss: UI styling
- next/headers: Secure cookie access in server components

## Commands
npm run dev       -> Start development server
npm run build     -> Build for production
npm start         -> Start production server

## Example Behavior
Visit /login       -> Google login button appears
Login              -> Redirects to /welcome, stores cookie
Refresh page       -> Session persists via cookie
Logout             -> Clears cookie, redirects to /login
Visit /welcome w/o cookie -> Redirects to /login

## Summary
This project demonstrates Google OAuth authentication using NextAuth.js with cookies for session management.  
It includes protected routes, login/logout control, and middleware-based redirection.
