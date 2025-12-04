
# Vasa•Mitra

A lightweight hostel management dashboard built with React and TypeScript. This project provides multi-branch support for managing rooms, residents, payments, staff, visitors and basic reporting.

## Key Features
- Multi-branch support (view and manage multiple hostels)
- Resident and room management with bed allocation
- Payment tracking with statuses (Paid / Due / Overdue)
- Staff and complaint management
- Visitor log and notices
- Lightweight, file-based mock database (localStorage) for development

## Quickstart (Local Development)

Prerequisites
- Node.js (16+ recommended)

Install and run
1. Install dependencies:
   ```powershell
   npm install
   ```
2. Copy `.env.example` to `.env.local` and adjust any environment variables if required.
3. Start the dev server:
   ```powershell
   npm run dev
   ```

Open `http://localhost:5173` (or the address shown in your terminal) to view the app.

Notes
- This project uses a mock data layer backed by `localStorage` for convenient local development. If you change the initial data in `services/mockDatabase.ts`, you may need to clear the app's local storage in your browser to see updates.
- The app includes a simple role-based UI (Admin, Resident, Staff, Security). Use the login page to select a role and branch for testing.

Development
- Code is organized under `pages/`, `components/`, `services/`, and `context/`.
- Run the TypeScript compiler / linter as part of your normal workflow if desired.

Contributing
- Feel free to open issues or submit PRs to improve features, tests, or the mock data.

License
- This repository does not include a license file. Add one if you plan to publish the project publicly.
