import { publication } from './publication.js';
import mongoose from 'mongoose';

const serviceSchema = new mongoose.Schema(
  {
    ...publication,
    id: { type: String },
    title: { type: String, required: true },
    category: { type: String, default: 'Engineering' },
    description: { type: String, required: true },
    tags: [{ type: String }],
    mockupImg: { type: String, default: '' },
  },
  { timestamps: true },
);

export default mongoose.model('Service', serviceSchema);
