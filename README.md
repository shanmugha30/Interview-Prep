# Prepwise — Interview Preparation

A responsive React application for organizing interview topics, questions, answers, and study notes. Built with React 18, Vite, React Router, Axios, and Tailwind CSS.

## Requirements

- Node.js 18 or newer
- npm
- Interview Preparation backend available at `http://localhost:8080`

## Setup

For a new project, the equivalent scaffold and dependency commands are:

```bash
npm create vite@latest prepwise -- --template react
cd prepwise
npm install
npm install axios react-router-dom
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
```

For this checkout, install and start the application with:

```bash
npm install
npm run dev
```

Create a production build with `npm run build`, or preview it with `npm run preview`.

## Configuration

The API base URL defaults to `http://localhost:8080`. To override it, create a `.env` file:

```env
VITE_API_BASE_URL=http://localhost:8080
```

The backend must allow the frontend origin through CORS and redirect successful Google OAuth sign-ins to this app with a `token`, `jwt`, or `access_token` query parameter (or hash parameter). The app stores the JWT in `localStorage` and Axios sends it as a Bearer token.

## Routes

- `/` — Google sign-in
- `/dashboard` — interview topics
- `/topics/:topicId/questions` — paginated practice questions
- `/topics/:topicId/questions/new` — create a question and answer
- `/topics/:topicId/notes` — view topic notes
- `/topics/:topicId/notes/edit` — create or update topic notes
