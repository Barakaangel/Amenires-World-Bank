/**
 * Verification script for WAF Middleware logic
 */

const Module = require('module');
const originalRequire = Module.prototype.require;
Module.prototype.require = function(name) {
  if (name === 'helmet') {
    return {
      contentSecurityPolicy: () => (req, res, next) => next()
    };
  }
  if (name === 'express-rate-limit') {
    return (config) => (req, res, next) => next();
  }
  if (name === 'express-slow-down') {
    return (config) => (req, res, next) => next();
  }
  if (name === 'crypto') {
    const crypto = originalRequire.apply(this, arguments);
    return {
      ...crypto,
      constants: crypto.constants
    };
  }
  return originalRequire.apply(this, arguments);
};

const { wafMiddleware } = require('../middleware/infrastructureHardening');

function testWAF(reqDescription, req) {
  console.log(`Testing: ${reqDescription}`);
  let blocked = false;
  const mockRes = {
    status: function(code) {
      this.statusCode = code;
      if (code === 403) blocked = true;
      return this;
    },
    json: function(data) {
      this.data = data;
      return this;
    }
  };
  const mockNext = () => {};

  wafMiddleware(req, mockRes, mockNext);

  if (blocked) {
    console.log('🛡️  Blocked by WAF');
  } else {
    console.log('✅ Passed WAF');
  }
  console.log('---');
  return blocked;
}

const tests = [
  {
    desc: 'Normal login request',
    req: {
      body: { username: 'jdoe', password: 'Password123!' },
      query: {},
      params: {},
      get: () => 'Mozilla/5.0',
      path: '/api/auth/login'
    },
    expectedBlocked: false
  },
  {
    desc: 'SQL Injection in body',
    req: {
      body: { username: "admin' OR 1=1 --" },
      query: {},
      params: {},
      get: () => 'Mozilla/5.0',
      path: '/api/auth/login'
    },
    expectedBlocked: true
  },
  {
    desc: 'XSS in body',
    req: {
      body: { comment: "<script>alert('xss')</script>" },
      query: {},
      params: {},
      get: () => 'Mozilla/5.0',
      path: '/api/comments'
    },
    expectedBlocked: true
  },
  {
    desc: 'Path Traversal in URL',
    req: {
      body: {},
      query: {},
      params: {},
      get: () => 'Mozilla/5.0',
      path: '/api/files/../../etc/passwd'
    },
    expectedBlocked: true
  }
];

let allPassed = true;
tests.forEach(t => {
  const isBlocked = testWAF(t.desc, t.req);
  if (isBlocked !== t.expectedBlocked) {
    console.log(`❌ TEST FAILED: ${t.desc}. Expected blocked: ${t.expectedBlocked}, Actual blocked: ${isBlocked}`);
    allPassed = false;
  }
});

if (allPassed) {
  console.log('✨ ALL WAF LOGIC TESTS PASSED!');
} else {
  console.log('💥 SOME TESTS FAILED!');
  process.exit(1);
}
