import { publication } from './publication.js';
import mongoose from 'mongoose';

const experienceSchema = new mongoose.Schema(
  {
    ...publication,
    organization: { type: String, required: true },
    period: { type: String, required: true },
    role: { type: String, required: true },
    description: { type: String, required: true },
  },
  { timestamps: true },
);

export default mongoose.model('Experience', experienceSchema);
