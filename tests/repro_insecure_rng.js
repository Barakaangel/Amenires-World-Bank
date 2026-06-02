const Module = require('module');
const originalRequire = Module.prototype.require;

Module.prototype.require = function(path) {
  if (path === 'bcryptjs' || path === 'argon2') {
    return {
      hash: async (p) => p,
      compare: async (p, h) => p === h
    };
  }
  return originalRequire.apply(this, arguments);
};

const { generateSecurePassword } = require('../middleware/security');

console.log('Testing generateSecurePassword with mocked Math.random()...');

const originalRandom = Math.random;

// Mock Math.random to always return 0
Math.random = () => 0;
const pwd1a = generateSecurePassword(12);
const pwd1b = generateSecurePassword(12);
console.log('Mocked Math.random() = 0, Password 1:', pwd1a);
console.log('Mocked Math.random() = 0, Password 2:', pwd1b);

// Restore original Math.random
Math.random = originalRandom;

if (pwd1a === pwd1b && pwd1a.length > 0) {
    console.log('ISSUE DETECTED: generateSecurePassword is predictable via Math.random() mocking.');
} else {
    console.log('Password generation seems independent of Math.random() (or at least different).');
}
