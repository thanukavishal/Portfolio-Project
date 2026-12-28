import { Folder, Layers, Briefcase, MessageSquare } from 'lucide-react';
export const types = {
  projects: {
    label: 'Projects',
    single: 'project',
    icon: Folder,
    image: 'image',
    fields: ['title', 'subtitle', 'category', 'tags', 'description'],
    required: ['title', 'description'],
  },
  services: {
    label: 'Services',
    single: 'service',
    icon: Layers,
    image: 'mockupImg',
    fields: ['title', 'category', 'tags', 'description'],
    required: ['title', 'description'],
  },
  experiences: {
    label: 'Experience',
    single: 'experience',
    icon: Briefcase,
    fields: ['organization', 'role', 'period', 'description'],
    required: ['organization', 'role', 'period', 'description'],
  },
  testimonials: {
    label: 'Testimonials',
    single: 'testimonial',
    icon: MessageSquare,
    image: 'avatar',
    fields: ['author', 'role', 'institution', 'rating', 'quote'],
    required: ['author', 'quote'],
  },
};
export const titleOf = (item) => item.title || item.organization || item.author;
export const liveFeature = (item) =>
  item.status === 'published' && item.featured;
export const idOf = (item) => item._id;
export const clean = ({
  _id,
  __v,
  createdAt,
  updatedAt,
  displayOrder,
  kind,
  ...item
}) => item;
export const json = (method, data) => ({ method, body: JSON.stringify(data) });
