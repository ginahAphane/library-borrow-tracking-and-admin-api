# Library Borrow Tracking and Admin API

A NestJS + Prisma API for managing book borrow requests, space bookings, and admin operations for a small library system.

This project was built as part of the Power Learn Project coursework. It extends the earlier reading-list project by adding real backend rules for borrowing, returning, fines, and booking conflicts.

## Features

- Create borrow requests from a reading list
- Librarian-only approval workflow: `PENDING -> APPROVED -> BORROWED -> RETURNED`
- Automatic fine calculation for late returns
- Space bookings with server-side overlap check to prevent double-booking
- Admin-only routes for viewing all borrow requests and bookings
- Pure fine calculator function with Jest unit tests

## Tech Stack

- NestJS
- Prisma + PostgreSQL / SQLite
- TypeScript
- Jest for testing
- JWT Auth + Role Guard for admin routes

## Project Structure

```text
api/
  src/
    borrow-requests/
      borrow-requests.controller.ts
      borrow-requests.service.ts
      borrow-requests.module.ts
      dto/create-borrow-request.dto.ts
      fine-calculator.ts
      fine-calculator.spec.ts
    bookings/
      bookings.controller.ts
      bookings.service.ts
      bookings.module.ts
      dto/create-booking.dto.ts
    auth/
      auth.module.ts
      jwt-auth.guard.ts
      roles.guard.ts
  prisma/
    schema.prisma