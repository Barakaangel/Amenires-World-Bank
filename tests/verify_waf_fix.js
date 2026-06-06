/**
 * WAF Integration Verification (with module mocking)
 * Verifies that the middleware ordering and fallbacks work together correctly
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

async function runTests() {
  console.log('--- WAF INTEGRATION VERIFICATION ---');

  // Scenario 1: Malicious body after parsing (This is what we fixed)
  console.log('\nScenario 1: Malicious body after parsing');
  const req1 = {
    body: { data: 'DROP TABLE users' },
    query: {},
    params: {},
    get: () => 'Mozilla/5.0',
    ip: '127.0.0.1',
    path: '/api/test'
  };
  const res1 = mockResponse();
  next.called = false;
  wafMiddleware(req1, res1, next);
  if (res1.statusCode === 403) {
    console.log('✅ PASS: Malicious body was BLOCKED');
  } else {
    console.log('❌ FAIL: Malicious body was NOT blocked');
    process.exit(1);
  }

  // Scenario 2: Normal request (No false positives)
  console.log('\nScenario 2: Normal request');
  const req2 = {
    body: { email: 'user@example.com', password: 'securePassword123!' },
    query: { page: '1' },
    params: { id: 'abc-123' },
    get: () => 'Mozilla/5.0',
    ip: '127.0.0.1',
    path: '/api/auth/login'
  };
  const res2 = mockResponse();
  next.called = false;
  wafMiddleware(req2, res2, next);
  if (next.called && res2.statusCode !== 403) {
    console.log('✅ PASS: Normal request was ALLOWED');
  } else {
    console.log('❌ FAIL: Normal request was blocked or next was not called');
    process.exit(1);
  }

  // Scenario 3: Malicious query parameter
  console.log('\nScenario 3: Malicious query parameter');
  const req3 = {
    body: {},
    query: { search: "SELECT * FROM users" },
    params: {},
    get: () => 'Mozilla/5.0',
    ip: '127.0.0.1',
    path: '/api/users'
  };
  const res3 = mockResponse();
  next.called = false;
  wafMiddleware(req3, res3, next);
  if (res3.statusCode === 403) {
    console.log('✅ PASS: Malicious query param was BLOCKED');
  } else {
    console.log('❌ FAIL: Malicious query param was NOT blocked');
    process.exit(1);
  }

  // Scenario 4: Missing fields (Testing the fallback)
  console.log('\nScenario 4: Missing fields (Testing the fallback)');
  const req4 = {
    body: undefined,
    query: undefined,
    params: undefined,
    get: () => 'Mozilla/5.0',
    ip: '127.0.0.1',
    path: '/api/health'
  };
  const res4 = mockResponse();
  next.called = false;
  try {
    wafMiddleware(req4, res4, next);
    if (next.called) {
      console.log('✅ PASS: WAF handled missing fields gracefully and allowed healthy request');
    } else {
      console.log('❌ FAIL: next() not called on missing fields');
      process.exit(1);
    }
  } catch (error) {
    console.log('❌ FAIL: WAF crashed on missing fields:', error.message);
    process.exit(1);
  }

  console.log('\n✨ ALL INTEGRATION VERIFICATION SCENARIOS PASSED ✨');
}

runTests();
