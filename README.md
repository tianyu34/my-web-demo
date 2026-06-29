# Tianyu Yang | CV Website

A modern full-stack resume website that showcases personal information, work experience, skills, and projects.

## Project Structure

```
my-web/
├── backend/          # Express API server
│   ├── src/
│   │   ├── index.js
│   │   └── resume-data.js
│   ├── package.json
│   └── .gitignore
└── frontend/         # React + Vite frontend app
    ├── src/
    │   ├── App.jsx
    │   ├── main.jsx
    │   └── styles.css
    ├── index.html
    ├── package.json
    ├── vite.config.js
    └── .gitignore
```

## Quick Start

### Option 1: Start frontend and backend separately

**Start the backend:**
```bash
cd backend
npm install
npm run dev
```
The backend will run at `http://localhost:4000`.

**Start the frontend in a new terminal:**
```bash
cd frontend
npm install
npm run dev
```
The frontend will run at `http://localhost:5173`.

### Option 2: Start both together (optional)

From the project root:

```bash
npm install -g concurrently
npm install
npm run dev:all
```

## API Endpoints

### Get resume data
```http
GET /api/resume
```
Returns JSON containing personal information, work experience, education, skills, and projects.

### Submit contact form
```http
POST /api/contact
Content-Type: application/json
```

Example body:
```json
{
  "name": "Your Name",
  "email": "your.email@example.com",
  "message": "Your message"
}
```

Example success response:
```json
{
  "success": true,
  "message": "Thank you for your message! We will reply shortly.",
  "data": {
    "name": "Your Name",
    "email": "your.email@example.com"
  }
}
```

## Build

### Frontend production build
```bash
cd frontend
npm run build
```
Output will be generated in `frontend/dist/`.

### Backend start
```bash
cd backend
npm start
```

## Tech Stack

**Frontend**
- React 18
- Vite 5
- JavaScript (JSX)
- CSS 3

**Backend**
- Node.js
- Express 4
- JavaScript
- CORS support

## Environment Variables

### Backend
You can optionally set the port environment variable (default: 4000):
```bash
PORT=5000 npm run dev
```

### Frontend
Vite is configured to proxy `/api/*` requests to the backend.

## Upload to GitHub

Run the following commands in the project root:

```bash
git init
git add .
git commit -m "Initial commit"
```

Then create a new repository on GitHub and run:

```bash
git branch -M main
git remote add origin https://github.com/<your-username>/<your-repo-name>.git
git push -u origin main
```

If you prefer, you can also create the repository directly from GitHub and then connect it using the same `git remote add origin` command.
