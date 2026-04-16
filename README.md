# Sales Dashboard – Aforro React Assignment

A React-based sales dashboard implementing the Figma design reference, along with a users data table powered by a public API.

## Setup

```bash
npm install
npm run dev
```

Open `http://localhost:5173` in your browser.

## Features Implemented

### Part 1 – Dashboard UI
Built to match the Figma design as closely as possible:
- **Dashboard** – KPI stat cards, revenue bar chart, visitor area chart, customer satisfaction chart, target vs reality comparison, top products table with progress bars, world map placeholder, and volume vs service chart
- **Leaderboard** – Top 3 podium cards with progress bars, full ranked table
- **Orders** – Searchable and filterable orders table with status badges
- **Products** – Product card grid with ratings and stock indicators
- **Sales Report** – Annual revenue/profit bar chart, category pie chart, expense trend line
- **Messages** – Chat interface with conversation list and message send
- **Settings** – Profile form, notification toggles, security settings
- Collapsible sidebar, sticky header, responsive layout

All charts built with Recharts. Icons from Lucide React. Styling via plain CSS with custom properties.

### Part 2 – API Integration
The **Users** page (accessible from the sidebar) fetches from `https://jsonplaceholder.typicode.com/users` and displays:

| Feature | Detail |
|---|---|
| Columns | Name, Email, Company Name, City |
| Search | Filters by name or email in real time |
| Sort | Click "Name" column header to toggle A→Z, Z→A, or unsorted |
| Filter | Dropdown to filter by city (dynamically populated from API) |
| Loading state | Spinner shown while fetching |
| Error state | Error message with retry option if fetch fails |

## Tech Stack

- React 18 + Vite
- Recharts (charts)
- Lucide React (icons)
- Plain CSS (no UI framework)
- Fetch API (data fetching)

## Assumptions & Decisions

- Used React state for client-side routing instead of React Router, since this is a single-page app with no need for URL-based navigation
- The world map in the original design was replaced with an SVG illustration since no map library was specified
- Pixel-perfect accuracy was not the focus; layout structure and visual hierarchy were prioritised as per the brief
- All data outside the users API (orders, products, charts) uses realistic mock data to demonstrate the UI
