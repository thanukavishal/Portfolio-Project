# Thanuka Vishal — Portfolio

Full-stack personal portfolio built with **React**, **Vite**, **Tailwind CSS**, **Express**, and **MongoDB Atlas**, featuring a hidden password-protected admin dashboard for managing content.

## Features

- **Dynamic Portfolio Sections**: Services, Experience, Featured & All Projects (with detailed Case Studies), and Testimonials fetched from MongoDB.
- **Hidden Admin Dashboard**: Accessible only via `/admin` or `#admin` (no visible login button on the public site), protected by password + JWT authentication.
- **Full CRUD Management**: Add, edit, and delete Services, Experience, Projects (including Case Study details & Featured toggle), and Testimonials.
- **Resume Viewer**: Direct CV preview/download from `public/assets/Thanuka_Vishal_CV.pdf`.

## Local Setup

### 1. Frontend
```bash
npm install
npm run dev
```

### 2. Backend (`server/`)
```bash
cd server
npm install
```

Create `server/.env` (never commit this file):
```env
MONGODB_URI=your_mongodb_atlas_connection_string
PORT=5000
JWT_SECRET=your_jwt_secret
ADMIN_PASSWORD=your_admin_password
```

Seed the database (optional, after whitelisting your IP in MongoDB Atlas):
```bash
npm run seed
```

Start the backend server:
```bash
npm run dev
```

## Admin Access

Navigate to `http://localhost:3000/admin` (or `https://your-domain.vercel.app/admin`) and log in with your `ADMIN_PASSWORD`.

## Deploying to Vercel

1. Push this repository to GitHub (`.env` and `server/.env` are excluded via `.gitignore`).
2. Add your environment variables (`MONGODB_URI`, `JWT_SECRET`, `ADMIN_PASSWORD`, `VITE_API_URL`) in the **Vercel Project Settings → Environment Variables**.
3. Deploy from your GitHub repository.
