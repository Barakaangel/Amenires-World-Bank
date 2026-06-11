
const express = require('express');
const request = require('supertest');
const { wafMiddleware } = require('../middleware/infrastructureHardening');

async function testWaf() {
  const app = express();
  // WAF before body parser - VULNERABLE
  app.use(wafMiddleware);
  app.use(express.json());
  app.post('/test', (req, res) => res.json({ success: true }));

  console.log('Testing WAF before body parser...');
  const response = await request(app)
    .post('/test')
    .send({ query: "SELECT * FROM users WHERE id = '1' OR 1=1 --" });

  if (response.status === 200) {
    console.log('❌ VULNERABILITY: WAF bypassed! SQL injection payload was accepted.');
  } else {
    console.log('✅ WAF blocked the request.');
  }

  const appFixed = express();
  // WAF after body parser - FIXED
  appFixed.use(express.json());
  appFixed.use(wafMiddleware);
  appFixed.post('/test', (req, res) => res.json({ success: true }));

  console.log('\nTesting WAF after body parser...');
  const responseFixed = await request(appFixed)
    .post('/test')
    .send({ query: "SELECT * FROM users WHERE id = '1' OR 1=1 --" });

  if (responseFixed.status === 200) {
    console.log('❌ Still bypassed? Check regex patterns.');
  } else {
    console.log('✅ Success: WAF blocked the request when placed after body parser.');
  }
}

testWaf().catch(console.error);
