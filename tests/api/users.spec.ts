import { expect, test } from '@playwright/test';
import request from 'supertest';

const BASE = process.env.REQRES_BASE_URL ?? '';
const API_KEY = process.env.REQRES_API_KEY ?? '';

test.skip(BASE === '', 'REQRES_BASE_URL is required');
test.skip(API_KEY === '', 'REQRES_API_KEY is required by reqres.in');

test('GET /users returns 200 and a non-empty array', async () => {
  const res = await request(BASE)
    .get('/api/users?page=1')
    .set('x-api-key', API_KEY);

  expect(res.status).toBe(200);
  expect(Array.isArray(res.body.data)).toBe(true);
  expect(res.body.data.length).toBeGreaterThan(0);
});

test('POST /users returns 201 and the created object', async () => {
  const payload = { name: 'Jair', job: 'Principal QA' };

  const res = await request(BASE)
    .post('/api/users')
    .set('x-api-key', API_KEY)
    .send(payload);

  expect(res.status).toBe(201);
  expect(res.body.name).toBe(payload.name);
  expect(res.body.job).toBe(payload.job);
});

test('POST /users response contains id and name', async () => {
  const res = await request(BASE)
    .post('/api/users')
    .set('x-api-key', API_KEY)
    .send({ name: 'Schema Check', job: 'QA' });

  expect(res.body).toHaveProperty('id');
  expect(res.body).toHaveProperty('name');
  expect(typeof res.body.id).toBe('string');
  expect(typeof res.body.name).toBe('string');
});
