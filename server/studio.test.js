// Run with STUDIO_TEST_PORT set to a local MongoDB port. Never use the app database.
import test from 'node:test';
import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import mongoose from 'mongoose';

const port = Number(process.env.STUDIO_TEST_PORT);
test(
  'legacy visibility, draft isolation, ordering and trash',
  { skip: !port },
  async (t) => {
    const database = 'studio_test_' + randomUUID().replaceAll('-', '');
    Object.assign(process.env, {
      VERCEL: '1',
      MONGODB_URI: 'mongodb://127.0.0.1:' + port + '/' + database,
      JWT_SECRET: randomUUID(),
      ADMIN_PASSWORD: randomUUID(),
    });
    const app = (await import('./index.js')).default;
    const server = app.listen(0, '127.0.0.1');
    await new Promise((resolve) => server.once('listening', resolve));
    t.after(async () => {
      server.close();
      if (mongoose.connection.name === database)
        await mongoose.connection.dropDatabase();
      await mongoose.disconnect();
    });
    const base = 'http://127.0.0.1:' + server.address().port + '/api/';
    const call = (path, method = 'GET', body, token = '') =>
      fetch(base + path, {
        method,
        headers: {
          'Content-Type': 'application/json',
          Authorization: 'Bearer ' + token,
        },
        body: JSON.stringify(body),
      });
    const { token } = await (
      await call('auth/login', 'POST', { password: process.env.ADMIN_PASSWORD })
    ).json();
    assert.ok(token);
    for (const name of [
      'projects',
      'services',
      'experiences',
      'testimonials',
    ]) {
      assert.equal((await call('admin/' + name)).status, 401);
    }
    assert.equal((await call('media')).status, 401);
    const legacy = await mongoose.connection
      .collection('projects')
      .insertOne({ title: 'Existing', description: 'Original' });
    const draft = await (
      await call(
        'projects',
        'POST',
        { title: 'New', description: 'New', status: 'draft' },
        token,
      )
    ).json();
    const titles = async () =>
      (await (await call('projects')).json()).map((p) => p.title);
    assert.deepEqual(await titles(), ['Existing']);
    assert.equal(
      (await (await call('admin/projects', 'GET', undefined, token)).json())
        .length,
      2,
    );
    const path = 'projects/' + draft._id;
    assert.equal(
      (await call(path, 'PUT', { status: 'published' }, token)).status,
      200,
    );
    const order = { ids: [draft._id, legacy.insertedId] };
    assert.equal(
      (await call('admin/projects/order', 'PUT', order)).status,
      401,
    );
    assert.equal(
      (await call('admin/projects/order', 'PUT', order, token)).status,
      200,
    );
    assert.deepEqual(await titles(), ['New', 'Existing']);
    for (const status of ['archived', 'draft']) {
      await call(path, 'PUT', { status }, token);
      assert.deepEqual(await titles(), ['Existing']);
    }
    await call(path, 'DELETE', undefined, token);
    assert.equal(
      (await (await call('admin/projects', 'GET', undefined, token)).json())[0]
        .status,
      'trash',
    );
    await call(path, 'PUT', { status: 'published' }, token);
    assert.deepEqual(await titles(), ['New', 'Existing']);
    // New fields must disappear on restore, including records created before Studio.
    const oldPath = 'projects/' + legacy.insertedId;
    const blocks = [{ kind: 'Code', text: 'test' }];
    await call(oldPath, 'PUT', { customStudy: true, blocks }, token);
    const revisions = 'admin/' + oldPath + '/history';
    assert.equal((await call(revisions)).status, 401);
    const [{ values }] = await (
      await call(revisions, 'GET', undefined, token)
    ).json();
    assert.equal(values.title, 'Existing');
    const getLegacy = async () =>
      (await (await call('projects')).json()).find(
        (i) => i.title === 'Existing',
      );
    assert.equal((await getLegacy()).blocks[0].kind, 'Code');
    assert.equal((await getLegacy()).history, undefined);
    assert.equal(
      (
        await call(
          oldPath + '?restore=1',
          'PUT',
          { ...values, status: 'published' },
          token,
        )
      ).status,
      200,
    );
    assert.equal((await getLegacy()).blocks.length, 0);
    assert.equal((await getLegacy()).customStudy, undefined);
    assert.equal(
      (await call('admin/website', 'PUT', { headline: 'Changed' }, token))
        .status,
      200,
    );
    assert.equal((await (await call('website')).json()).headline, 'Changed');
    await call('admin/website', 'PUT', {}, token);
    const site = await (await call('website')).json();
    assert.equal(site.headline, undefined);
    assert.equal(site.history, undefined);
    assert.equal((await call('admin/analytics')).status, 401);
    assert.equal(
      (await call('events', 'POST', { event: 'invalid' })).status,
      400,
    );
    assert.equal(
      (
        await call('events', 'POST', {
          event: 'view',
          source: 'direct',
          device: 'mobile',
        })
      ).status,
      204,
    );
    const [day] = await (
      await call('admin/analytics', 'GET', undefined, token)
    ).json();
    assert.deepEqual(day.counts, { view: 1, direct: 1, mobile: 1 });
  },
);
