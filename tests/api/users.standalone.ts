import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import dotenv from 'dotenv';
import request from 'supertest';

dotenv.config({ path: '.env.api' });

const BASE = process.env.REQRES_BASE_URL ?? '';
const API_KEY = process.env.REQRES_API_KEY ?? '';
const testOptions = API_KEY === '' ? { skip: 'REQRES_API_KEY is required by reqres.in' } : {};

if (BASE === '') {
  throw new Error('REQRES_BASE_URL is required');
}

describe('users api', () => {
  it('GET /users returns 200 and a non-empty array', testOptions, async () => {
    const res = await request(BASE)
      .get('/api/users?page=1')
      .set('x-api-key', API_KEY);

    assert.equal(res.status, 200);
    assert.equal(Array.isArray(res.body.data), true);
    assert.equal(res.body.data.length > 0, true);
  });

  it('POST /users returns 201 and the created object', testOptions, async () => {
    const payload = { name: 'Jair', job: 'Principal QA' };

    const res = await request(BASE)
      .post('/api/users')
      .set('x-api-key', API_KEY)
      .send(payload);

    assert.equal(res.status, 201);
    assert.equal(res.body.name, payload.name);
    assert.equal(res.body.job, payload.job);
  });

  it('POST /users response contains id and name', testOptions, async () => {
    const res = await request(BASE)
      .post('/api/users')
      .set('x-api-key', API_KEY)
      .send({ name: 'Schema Check', job: 'QA' });

    assert.equal(typeof res.body.id, 'string');
    assert.equal(typeof res.body.name, 'string');
  });
});
