import { publication } from './publication.js';
import mongoose from 'mongoose';

const testimonialSchema = new mongoose.Schema(
  {
    ...publication,
    quote: { type: String, required: true },
    author: { type: String, required: true },
    role: { type: String, default: '' },
    institution: { type: String, default: '' },
    avatar: { type: String, default: '' },
    rating: { type: Number, default: 5, min: 1, max: 5 },
  },
  { timestamps: true },
);

export default mongoose.model('Testimonial', testimonialSchema);
