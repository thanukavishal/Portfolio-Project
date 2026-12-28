import express from 'express';
import mongoose from 'mongoose';
import { requireAuth } from './middleware/auth.js';

export const historyField = {
  type: [mongoose.Schema.Types.Mixed],
  select: false,
  default: undefined,
};
export function historyRoute(app, path, Model) {
  app.get(path + '/:id/history', requireAuth, async (req, res, next) => {
    try {
      const record = await Model.findById(req.params.id)
        .select('history')
        .lean();
      res.set('Cache-Control', 'no-store').json(record?.history || []);
    } catch (e) {
      next(e);
    }
  });
}

// Keep the previous values and the write together in one document. Never nest history.
export async function revise(
  Model,
  id,
  fields,
  create = false,
  replace = false,
) {
  const before = await Model.findById(id).lean();
  if (!before && !create) return null;
  const { _id, __v, createdAt, updatedAt, history, displayOrder, ...values } =
    before || {};
  const changes = Object.fromEntries(
    Object.entries(fields).filter(
      ([key]) =>
        !key.startsWith('$') &&
        !key.includes('.') &&
        ![
          '_id',
          'history',
          '__v',
          'createdAt',
          'updatedAt',
          'displayOrder',
        ].includes(key),
    ),
  );
  // Reverting a snapshot must also remove optional fields introduced after it.
  const unset = Object.fromEntries(
    Object.keys(values)
      .filter(
        (key) =>
          !Object.hasOwn(changes, key) &&
          Model.schema.pathType(key) !== 'adhocOrUndefined',
      )
      .map((k) => [k, 1]),
  );
  const result = await Model.findOneAndUpdate(
    {
      _id: id,
      ...(before
        ? { __v: __v ?? { $exists: false } }
        : { __v: { $exists: false } }),
    },
    {
      ...(replace ? { $unset: unset } : {}),
      $set: changes,
      $inc: { __v: 1 },
      $push: {
        history: { $each: [{ date: new Date(), values }], $slice: -20 },
      },
    },
    { new: true, runValidators: true, upsert: !before && create },
  );
  if (!result) throw Error('Content changed. Reload before editing.');
  return result;
}

const router = express.Router();
const fields =
  'name headline tagline availability intro expertise about location university degree portraitImage logo resume email github linkedin contact closing tools seoTitle description shareImage favicon'.split(
    ' ',
  );
const siteSchema = new mongoose.Schema(
  {
    _id: String,
    history: historyField,
    ...Object.fromEntries(
      fields.map((key) => [key, { type: String, maxlength: 2000 }]),
    ),
    speed: { type: Number, min: 0, max: 2 },
    glow: { type: Number, min: 0, max: 2 },
    hideTools: Boolean,
    hideReel: Boolean,
    hideServices: Boolean,
    hideAbout: Boolean,
    hideExperience: Boolean,
    hideTestimonials: Boolean,
  },
  { timestamps: true },
);
const Site = mongoose.model('Website', siteSchema);
historyRoute(router, '/admin/website', Site);
router.get('/website', async (req, res, next) => {
  try {
    res
      .set('Cache-Control', 'no-store')
      .json((await Site.findById('site').lean()) || {});
  } catch (e) {
    next(e);
  }
});
router.put('/admin/website', requireAuth, async (req, res, next) => {
  try {
    const fields = Object.fromEntries(
      Object.entries(req.body).filter(([k]) =>
        ['String', 'Boolean', 'Number'].includes(siteSchema.path(k)?.instance),
      ),
    );
    for (const key of [
      'github',
      'linkedin',
      'resume',
      'portraitImage',
      'logo',
      'shareImage',
      'favicon',
    ]) {
      if (fields[key] && typeof fields[key] !== 'string')
        return res.sendStatus(400);
      if (fields[key] && !/^(https?:\/\/|\/(?!\/))[^\s\\]+$/i.test(fields[key]))
        return res.status(400).json({ error: 'Invalid URL for ' + key });
    }
    if (fields.shareImage) {
      try {
        new URL(fields.shareImage, 'https://site.invalid');
      } catch {
        return res.status(400).json({ error: 'Invalid share image URL' });
      }
    }
    res.json(await revise(Site, 'site', fields, true, true));
  } catch (e) {
    next(e);
  }
});

// Anonymous event counters only. No raw referrers, addresses or tracking IDs.
const Daily = mongoose.model(
  'DailyMetric',
  new mongoose.Schema({
    _id: String,
    counts: { type: Map, of: Number },
    expires: { type: Date, expires: 0 },
  }),
);
router.post('/events', async (req, res, next) => {
  try {
    const { event, device, source, project } = req.body;
    if (!['view', 'archive', 'contact', 'resume', 'project'].includes(event))
      return res.sendStatus(400);
    const counters = { ['counts.' + event]: 1 };
    if (event === 'view') {
      if (
        !['mobile', 'desktop'].includes(device) ||
        !['direct', 'social', 'search', 'other'].includes(source)
      )
        return res.sendStatus(400);
      counters['counts.' + device] = 1;
      counters['counts.' + source] = 1;
    }
    if (event === 'project') {
      if (
        typeof project !== 'string' ||
        !mongoose.isObjectIdOrHexString(project) ||
        !(await mongoose
          .model('Project')
          .exists({
            _id: project,
            $or: [{ status: 'published' }, { status: { $exists: false } }],
          }))
      )
        return res.sendStatus(400);
      counters['counts.p' + project] = 1;
    }
    await Daily.updateOne(
      { _id: new Date().toISOString().slice(0, 10) },
      {
        $inc: counters,
        $setOnInsert: { expires: new Date(Date.now() + 91 * 86400000) },
      },
      { upsert: true },
    );
    res.sendStatus(204);
  } catch (e) {
    next(e);
  }
});
router.get('/admin/analytics', requireAuth, async (req, res, next) => {
  try {
    res
      .set('Cache-Control', 'no-store')
      .json(await Daily.find().sort({ _id: -1 }).limit(91));
  } catch (e) {
    next(e);
  }
});
export default router;
