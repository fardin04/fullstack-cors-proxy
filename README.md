# Story Hub

This is a fullstack project with a frontend built using Vite + React and a backend using Node.js + Express. The app displays a list of stories fetched from the backend API.

## Project Structure

```
fullstack-cors-proxy/
├── backend/
│   ├── package.json
│   └── server.js
├── frontend/
│   ├── package.json
│   ├── vite.config.js
│   ├── index.html
│   ├── README.md
│   └── src/
│       ├── App.jsx
│       ├── main.jsx
│       ├── App.css
│       └── assets/
```

## How to Run

### Backend
1. Navigate to the `backend` folder:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the server:
   ```bash
   npm start
   ```
   The backend will run on `http://localhost:5000` (default).

### Frontend
1. Navigate to the `frontend` folder:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
   The frontend will run on `http://localhost:5173` (default).

## Features
- Fetches stories from the backend API (`/api/stories`).
- Displays story title and content.
- Simple and clean UI.

## Technologies Used
- Frontend: React, Vite
- Backend: Node.js, Express
- HTTP Client: Axios

## License
MIT
