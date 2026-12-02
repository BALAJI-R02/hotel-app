# Hotel List App

A hotel listing app built with ReactJS and Redux Toolkit.

## Live Demo
https://hotel-app-tau-nine.vercel.app/

## Features
- Add and Edit hotel using a single reusable form with validation and image preview
- Card based list page with search by title, price range filter and pagination
- Edit and Delete options on each card with a success popup after delete
- Detail page with full hotel details and map location (Leaflet and OpenStreetMap)
- Browser Geolocation API to show the user's current location on the map
- Dynamic meta tags with React Helmet and alt text on all images
- Single Page Application, responsive for mobile and desktop

## Tech Stack
ReactJS, Redux Toolkit, React Router, React Helmet Async, Leaflet

## Run Locally
```
npm install
npm run dev
```

## Notes
- Backend is optional, so dummy data is used through a mock API (`src/services/hotelApi.js`) stored in localStorage.
- The mock API uses the same parameters as the real endpoints (search, price range, offset, limit), so it can be connected to an Express and PostgreSQL backend by changing only that file.
