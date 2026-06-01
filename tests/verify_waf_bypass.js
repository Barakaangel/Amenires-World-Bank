
const express = require('express');
const request = require('supertest');

const wafMiddleware = (req, res, next) => {
  const body = JSON.stringify(req.body);
  if (body.includes('SELECT')) {
    return res.status(403).json({ message: 'Blocked' });
  }
  next();
};

const app = express();

// Current order in server.js
app.use(wafMiddleware);
app.use(express.json());

app.post('/test', (req, res) => {
  res.status(200).json({ body: req.body });
});

async function runTest() {
  const response = await request(app)
    .post('/test')
    .send({ query: 'SELECT * FROM users' });

  console.log('Status Code:', response.status);
  console.log('Body:', response.body);

  if (response.status === 200) {
    console.log('VULNERABILITY CONFIRMED: WAF bypassed because it ran before body parser.');
  } else {
    console.log('WAF blocked the request.');
  }
}

runTest();
