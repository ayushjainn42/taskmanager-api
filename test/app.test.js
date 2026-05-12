const request = require('supertest');
const app = require('../src/app');

describe('Health Check', () => {
  test('GET /health returns ok', async () => {
    const res = await request(app).get('/health');
    expect(res.statusCode).toBe(200);
    expect(res.body.status).toBe('ok');
  });
});

describe('Tasks API', () => {
  test('GET /tasks returns empty list initially', async () => {
    const res = await request(app).get('/tasks');
    expect(res.statusCode).toBe(200);
    expect(res.body.tasks).toEqual([]);
  });

  test('POST /tasks creates a task', async () => {
    const res = await request(app)
      .post('/tasks')
      .send({ title: 'Test task', priority: 'high' });
    expect(res.statusCode).toBe(201);
    expect(res.body.title).toBe('Test task');
    expect(res.body.status).toBe('todo');
  });

  test('POST /tasks fails without title', async () => {
    const res = await request(app)
      .post('/tasks')
      .send({ priority: 'low' });
    expect(res.statusCode).toBe(400);
  });

  test('GET /tasks/:id returns a task', async () => {
    await request(app).post('/tasks').send({ title: 'Another task' });
    const res = await request(app).get('/tasks/1');
    expect(res.statusCode).toBe(200);
  });

  test('PUT /tasks/:id updates a task', async () => {
    const res = await request(app)
      .put('/tasks/1')
      .send({ status: 'done' });
    expect(res.statusCode).toBe(200);
    expect(res.body.status).toBe('done');
  });

  test('DELETE /tasks/:id removes a task', async () => {
    const res = await request(app).delete('/tasks/1');
    expect(res.statusCode).toBe(204);
  });

  test('GET /tasks/:id returns 404 for missing task', async () => {
    const res = await request(app).get('/tasks/999');
    expect(res.statusCode).toBe(404);
  });
});