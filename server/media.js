import express from 'express';
import mongoose from 'mongoose';
import { requireAuth } from './middleware/auth.js';

const Media = mongoose.model(
  'Media',
  new mongoose.Schema(
    {
      name: String,
      bytes: Buffer,
      type: String,
    },
    { timestamps: true },
  ),
);
const router = express.Router();

router.get('/', requireAuth, async (req, res, next) => {
  try {
    res.json(await Media.find().select('-bytes').sort({ createdAt: -1 }));
  } catch (e) {
    next(e);
  }
});
router.post(
  '/',
  requireAuth,
  express.raw({ type: 'image/*', limit: '3mb' }),
  async (req, res, next) => {
    try {
      const b = req.body;
      if (!Buffer.isBuffer(b))
        return res.status(400).json({ error: 'Missing image' });
      const type =
        b.subarray(0, 3).toString('hex') === 'ffd8ff'
          ? 'image/jpeg'
          : b.subarray(0, 8).toString('hex') === '89504e470d0a1a0a'
            ? 'image/png'
            : b.toString('ascii', 0, 4) === 'RIFF' &&
                b.toString('ascii', 8, 12) === 'WEBP'
              ? 'image/webp'
              : null;
      if (!type)
        return res.status(415).json({ error: 'Use PNG, JPEG or WebP' });
      const item = await Media.create({
        name: String(req.query.name || 'Image').slice(0, 150),
        bytes: b,
        type,
      });
      res.status(201).json({ _id: item._id, name: item.name });
    } catch (e) {
      next(e);
    }
  },
);
// Uploaded images are public by URL, while browsing the library requires authentication.
router.get('/:id', async (req, res, next) => {
  try {
    const file =
      mongoose.isObjectIdOrHexString(req.params.id) &&
      (await Media.findById(req.params.id));
    if (!file) return res.sendStatus(404);
    res
      .set({
        'Content-Type': file.type,
        'X-Content-Type-Options': 'nosniff',
        'Cache-Control': 'public, max-age=31536000, immutable',
      })
      .send(file.bytes);
  } catch (e) {
    next(e);
  }
});
export default router;
