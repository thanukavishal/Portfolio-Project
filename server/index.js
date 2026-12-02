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
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', dbState: mongoose.connection.readyState });
});

// Admin Auth
app.post('/api/auth/login', (req, res) => {
  const { password } = req.body;
  if (!password || password !== process.env.ADMIN_PASSWORD) {
    return res.status(401).json({ error: 'Invalid password' });
  }
  const token = jwt.sign({ role: 'admin' }, process.env.JWT_SECRET, {
    expiresIn: '7d',
  });
  res.json({ token });
});

app.get('/api/auth/verify', requireAuth, (req, res) => {
  res.json({ valid: true, role: req.admin.role });
});

// Helper to register CRUD routes for a Mongoose model
function registerCrudRoutes(path, Model) {
  // Public GET all
  app.get(path, async (req, res) => {
    try {
      const items = await Model.find().sort({ createdAt: 1 });
      res.json(items);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  });

  // Protected POST create
  app.post(path, requireAuth, async (req, res) => {
    try {
      const item = new Model(req.body);
      const saved = await item.save();
      res.status(201).json(saved);
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  });

  // Protected PUT update
  app.put(`${path}/:id`, requireAuth, async (req, res) => {
    try {
      const updated = await Model.findByIdAndUpdate(req.params.id, req.body, {
        new: true,
        runValidators: true,
      });
      if (!updated) {
        return res.status(404).json({ error: 'Item not found' });
      }
      res.json(updated);
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  });

  // Protected DELETE
  app.delete(`${path}/:id`, requireAuth, async (req, res) => {
    try {
      const deleted = await Model.findByIdAndDelete(req.params.id);
      if (!deleted) {
        return res.status(404).json({ error: 'Item not found' });
      }
      res.json({ deleted: true, id: req.params.id });
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  });
}

registerCrudRoutes('/api/services', Service);
registerCrudRoutes('/api/experiences', Experience);
registerCrudRoutes('/api/projects', Project);
registerCrudRoutes('/api/testimonials', Testimonial);

mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => {
    console.log('Connected to MongoDB Atlas');
    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error('MongoDB connection error:', err.message);
    process.exit(1);
  });
