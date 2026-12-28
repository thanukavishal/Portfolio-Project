import {historyField} from '../studio.js';
// Defaults keep pre-Studio documents visible without a migration.
export const publication = {
  history:historyField,
  status: {
    type: String,
    enum: ['published', 'draft', 'archived', 'trash'],
    default: 'published',
    required: true,
  },
  displayOrder: { type: Number, default: 0 },
};
