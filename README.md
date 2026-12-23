# Hotel Booking – Frontend

React + TypeScript web app for a hotel booking system. Guests search rooms by date and guests, book with an E-Receipt and follow their booking status. Staff approve or reject bookings, and admins manage rooms and receptionists.

**Backend repository:** https://github.com/Mk-Khant/hotel-booking-backend (Spring Boot + PostgreSQL)

## Features

- Dark luxury theme (daisyUI custom theme)
- Home page with an availability search (check-in, check-out, guests) and "N left" / "Sold out" badges
- Login and register with a live password-rule checklist
- Booking form with required E-Receipt upload and clear error messages
- Booking history: guests see their own bookings; admin and receptionist see all and can Approve / Reject
- Receipt preview in a large modal
- Admin pages: create / edit / delete room types (number of rooms, max guests) and manage receptionists (create, disable, enable)
- Role-aware navigation and buttons, confirmation dialogs instead of browser alerts

## Tech stack

React 19 · TypeScript · Vite 7 · Tailwind CSS 4 · daisyUI 5 · React Router · Axios · React Icons

## Run locally

Requirements: Node.js 20+ and the [backend](https://github.com/Mk-Khant/hotel-booking-backend) running on `http://localhost:8080`.

```bash
npm install
npm run dev
```

Open the address printed in the terminal (usually `http://localhost:5173`).

## How login works

The app calls `POST /api/auth/login`, stores the JWT in `localStorage` and sends it as `Authorization: Bearer <token>` on every request (Axios interceptor). A `401` response logs the user out automatically.

## Project structure

```
src/
  component/   pages and UI components (Home, Rooms, Booking, Admin ...)
  service/     API calls (Axios) and error helpers
  model/       TypeScript types
```

## Roadmap

- [x] Dark UI, availability search, booking workflow
- [x] Admin: rooms and receptionists
- [ ] API URL from an environment variable (for deployment)
- [ ] Online deployment

## Author

Min Khant Kyaw – [GitHub](https://github.com/Mk-Khant)
