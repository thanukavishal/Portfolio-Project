import { publication } from './publication.js';
import mongoose from 'mongoose';

const projectSchema = new mongoose.Schema(
  {
    ...publication,
    id: { type: String },
    title: { type: String, required: true },
    subtitle: { type: String, default: '' },
    category: { type: String, default: 'Full-Stack' },
    tags: [{ type: String }],
    image: { type: String, default: '' },
    description: { type: String, required: true },
    githubUrl: { type: String, default: '' },
    liveUrl: { type: String, default: '' },
    featured: { type: Boolean, default: false },
    blocks: [
      {
        kind: String,
        title: String,
        text: String,
        url: String,
        second: String,
      },
    ],
    customStudy: Boolean,
    caseStudy: {
      overview: { type: String, default: '' },
      theProblem: { type: String, default: '' },
      theSolution: { type: String, default: '' },
      myContribution: [{ type: String }],
      technologies: [{ type: String }],
      architecture: [
        {
          label: { type: String },
          detail: { type: String },
        },
      ],
      keyFeatures: [{ type: String }],
      challenges: { type: String, default: '' },
      result: { type: String, default: '' },
    },
  },
  { timestamps: true },
);

export default mongoose.model('Project', projectSchema);
