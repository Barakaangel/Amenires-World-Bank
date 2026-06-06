/**
 * WAF Bypass Reproduction Script (with module mocking)
 * Demonstrates that wafMiddleware fails to detect malicious payloads if run before body-parsing
 */

const Module = require('module');
const originalRequire = Module.prototype.require;

// Mock missing dependencies
Module.prototype.require = function(path) {
  if (path === 'helmet') {
    return {
      contentSecurityPolicy: () => (req, res, next) => next(),
    };
  }
  if (path === 'express-rate-limit') {
    return () => (req, res, next) => next();
  }
  return originalRequire.apply(this, arguments);
};

const { wafMiddleware } = require('../middleware/infrastructureHardening');

// Mock response object
const mockResponse = () => {
  const res = {};
  res.status = (code) => {
    res.statusCode = code;
    return res;
  };
  res.json = (data) => {
    res.body = data;
    return res;
  };
  return res;
};

// Mock next function
const next = () => {
  next.called = true;
};

console.log('--- Testing WAF with MALICIOUS payload in parsed body ---');
const reqWithParsedBody = {
  body: { query: 'SELECT * FROM users' },
  query: {},
  params: {},
  get: () => 'Mozilla/5.0',
  ip: '127.0.0.1',
  path: '/api/auth/login'
};

const res1 = mockResponse();
next.called = false;
wafMiddleware(reqWithParsedBody, res1, next);

if (res1.statusCode === 403) {
  console.log('✅ Correct: Malicious parsed body was BLOCKED');
} else {
  console.log('❌ Error: Malicious parsed body was NOT blocked');
}

console.log('\n--- Testing WAF with MALICIOUS payload in UNPARSED body (The Bypass) ---');
// Simulating middleware order issue: req.body is undefined because express.json() hasn't run yet
const reqWithUnparsedBody = {
  body: undefined,
  query: {},
  params: {},
  get: () => 'Mozilla/5.0',
  ip: '127.0.0.1',
  path: '/api/auth/login'
};

const res2 = mockResponse();
next.called = false;
wafMiddleware(reqWithUnparsedBody, res2, next);

if (next.called && res2.statusCode !== 403) {
  console.log('🚨 VULNERABILITY CONFIRMED: Malicious unparsed body BYPASSED the WAF');
} else {
  console.log('✅ WAF blocked the request or crashed (unlikely to block if body is undefined)');
}

console.log('\n--- Testing WAF with undefined body handling ---');
try {
    const reqUndefined = {
        body: undefined,
        query: undefined,
        params: undefined,
        get: () => 'Mozilla/5.0',
        ip: '127.0.0.1',
        path: '/api/test'
    };
    const res3 = mockResponse();
    next.called = false;
    wafMiddleware(reqUndefined, res3, next);
    console.log('WAF handled undefined fields without crashing');
} catch (error) {
    console.log('❌ WAF CRASHED on undefined fields:', error.message);
}
