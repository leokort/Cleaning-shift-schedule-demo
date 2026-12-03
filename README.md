# Shift Dispatch & Schedule Demo

A lightweight browser-based React prototype designed for a residential cleaning company's daily operations. It streamlines handling unexpected employee absences and rapidly assigning substitutes so customer visits stay on schedule.

## Live Workflow & Demo Accounts

Test the full role-based workflow using the quick-login buttons or by signing in

1. **Employee (`employee` / `demo123`)** – Views their own weekly schedule, reports or cancels an absence (_Sick Leave_ or _Personal Emergency_), and sees when a shift is covered.
2. **Substitute (`substitute` / `demo123`)** – Views open shifts and can claim a shift directly.
3. **Manager (`manager` / `demo123`)** – Monitors the weekly employee shift matrix, sees shifts needing a substitute, and assigns available substitutes without double-booking.

Use the **Reset Demo** button in the top navigation bar at any time to restore the initial state.

## Run Locally

## Run Locally

Requires **Node.js** (v18 or newer).

1. Clone the repository:
   ```bash
   git clone https://github.com/leokort/Cleaning-shift-schedule-demo.git
   ```
2. Navigate to the project folder:
   ```bash
   cd Cleaning-shift-schedule-demo
   ```
3. Install dependencies:
   ```bash
   npm install
   ```
4. Start the development server:
   ```bash
   npm run dev
   ```
5. Open the local URL shown in the terminal (usually `http://localhost:5173`).

## Scope

- **Focused Problem Solving:** Intentionally scoped around real-time absence reporting and substitute dispatch.

## Future Improvements

- **Polished UI & Styling:** Dedicate more time to refining the CSS and overall visual styling.
- **In-App Messaging:** Add a simple messaging field across all views so managers, employees, and substitutes can communicate directly about shift changes inside the app.
- **Backend & Real Authentication:** Replace `localStorage` with a real database and proper user authentication instead of demo login buttons.
- **Adding & Editing Shifts:** Allow managers to create new shifts or adjust shift times directly in the UI instead of using a fixed weekly schedule.
- **Managing Staff:** Enable adding or removing permanent employees and substitutes from the Employees page.
