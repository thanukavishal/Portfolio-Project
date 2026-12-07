
import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';
import jwt from 'jsonwebtoken';

import { requireAuth } from './middleware/auth.js';
import Service from './models/Service.js';
import Experience from './models/Experience.js';
import Project from './models/Project.js';
import Testimonial from './models/Testimonial.js';

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB connection caching for Vercel
let cached = globalThis.mongoose;

if (!cached) {
  cached = globalThis.mongoose = {
    conn: null,
    promise: null,
  };
}

async function connectToDatabase() {
  if (cached.conn) {
    return cached.conn;
  }

  if (!cached.promise) {
    cached.promise = mongoose
      .connect(process.env.MONGODB_URI)
      .then((mongooseInstance) => mongooseInstance)
      .catch((error) => {
        cached.promise = null;
        throw error;
      });
  }

  cached.conn = await cached.promise;
  return cached.conn;
}

// Ensure database connection before API requests
app.use(async (req, res, next) => {
  try {
    await connectToDatabase();
    next();
  } catch (error) {
    console.error('MongoDB connection error:', error.message);

    res.status(500).json({
      error: 'Database connection failed',
    });
  }
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    dbState: mongoose.connection.readyState,
  });
});

// Admin Authentication
app.post('/api/auth/login', (req, res) => {
  const { password } = req.body;

  if (!password || password !== process.env.ADMIN_PASSWORD) {
    return res.status(401).json({
      error: 'Invalid password',
    });
  }

  const token = jwt.sign(
    { role: 'admin' },
    process.env.JWT_SECRET,
    { expiresIn: '7d' }
  );

  res.json({ token });
});

app.get('/api/auth/verify', requireAuth, (req, res) => {
  res.json({
    valid: true,
    role: req.admin.role,
  });
});

// Register CRUD routes for Mongoose models
function registerCrudRoutes(path, Model) {

  // Public GET all
  app.get(path, async (req, res) => {
    try {
      const items = await Model.find().sort({ createdAt: 1 });
      res.json(items);
    } catch (error) {
      res.status(500).json({
        error: error.message,
      });
    }
  });

  // Protected POST create
  app.post(path, requireAuth, async (req, res) => {
    try {
      const item = new Model(req.body);
      const saved = await item.save();

      res.status(201).json(saved);
    } catch (error) {
      res.status(400).json({
        error: error.message,
      });
    }
  });

  // Protected PUT update
  app.put(`${path}/:id`, requireAuth, async (req, res) => {
    try {
      const updated = await Model.findByIdAndUpdate(
        req.params.id,
        req.body,
        {
          new: true,
          runValidators: true,
        }
      );

      if (!updated) {
        return res.status(404).json({
          error: 'Item not found',
        });
      }

      res.json(updated);
    } catch (error) {
      res.status(400).json({
        error: error.message,
      });
    }
  });

  // Protected DELETE
  app.delete(`${path}/:id`, requireAuth, async (req, res) => {
    try {
      const deleted = await Model.findByIdAndDelete(req.params.id);

      if (!deleted) {
        return res.status(404).json({
          error: 'Item not found',
        });
      }

      res.json({
        deleted: true,
        id: req.params.id,
      });
    } catch (error) {
      res.status(400).json({
        error: error.message,
      });
    }
  });
}

// Register API endpoints
registerCrudRoutes('/api/services', Service);
registerCrudRoutes('/api/experiences', Experience);
registerCrudRoutes('/api/projects', Project);
registerCrudRoutes('/api/testimonials', Testimonial);

// Root endpoint
app.get('/', (req, res) => {
  res.json({
    message: 'Portfolio API is running',
    status: 'ok',
  });
});

// Start local HTTP server when not running in Vercel serverless
if (!process.env.VERCEL) {
  const PORT = process.env.PORT || 5000;
  app.listen(PORT, () => {
    console.log(`Server listening on http://localhost:${PORT}`);
  });
}

// Export Express app for Vercel
export default app;
