# Task 2 – Doctor Appointment Booking System

A Node.js appointment-booking app based on the first reference screenshot, with a distinct clinic-inspired interface.

## Run
1. Install Node.js 18 or later.
2. Open this folder in VS Code.
3. Run `npm start`.
4. Open `http://localhost:5000`.

## Features
- Patient name and 10-digit phone validation.
- Doctor/specialty and available slot selection.
- Successful booking returns HTTP 201 Created.
- Invalid details return HTTP 400 Bad Request.
- A doctor/time slot already booked returns HTTP 409 Conflict.
- Appointment records are saved in `data/appointments.json`.

## API endpoints
- `GET /api/doctors`
- `GET /api/slots`
- `GET /api/appointments`
- `POST /api/appointments`

No external npm packages are required.
