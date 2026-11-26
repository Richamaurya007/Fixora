# Fixora – Local Repair Service Finder

A Next.js App Router project for finding and booking local repair services.

## Requirements
- Node.js 20.9 or later
- npm

## Run locally
1. Extract the ZIP file.
2. Open the `local-repair-finder` folder in Visual Studio Code.
3. Open Terminal in that folder (the folder containing `package.json`).
4. Run:

   ```bash
   npm install
   npm run dev
   ```

5. Open http://localhost:3000 in your browser.

## Main routes
- `/` – Fixora homepage
- `/login` – Demo login screen
- `/register` – Registration page
- `/dashboard` – Customer dashboard
- `/technician` – Technician dashboard
- `/booking` – Service booking
- `/my-booking` – Booking history

## Important authentication note
The login screen currently uses a browser-side demo session and does not verify credentials against a server. Connect a real authentication provider and database before using this project in production.
