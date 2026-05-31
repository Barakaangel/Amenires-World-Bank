const Module = require('module');
const originalRequire = Module.prototype.require;

Module.prototype.require = function(path) {
  if (path === 'bcryptjs') {
    return {
      hash: async (pw, salt) => 'hashed_' + pw,
      compare: async (pw, hashed) => 'hashed_' + pw === hashed
    };
  }
  return originalRequire.apply(this, arguments);
};

const { generateSecurePassword, validatePasswordStrength } = require('../middleware/security');
const assert = require('assert');

function testGenerateSecurePassword() {
  console.log('Testing generateSecurePassword...');

  // Test default length
  const pwd1 = generateSecurePassword();
  console.log('Generated (24):', pwd1);
  assert.strictEqual(pwd1.length, 24, 'Default length should be 24');

  // Test custom length
  const pwd2 = generateSecurePassword(32);
  console.log('Generated (32):', pwd2);
  assert.strictEqual(pwd2.length, 32, 'Length should be 32');

  // Test character classes
  const hasUpper = /[A-Z]/.test(pwd1);
  const hasLower = /[a-z]/.test(pwd1);
  const hasNumber = /[0-9]/.test(pwd1);
  const hasSymbol = /[!@#$%^&*()_+\-=\[\]{}|;:,.<>?]/.test(pwd1);

  assert.ok(hasUpper, 'Should contain uppercase');
  assert.ok(hasLower, 'Should contain lowercase');
  assert.ok(hasNumber, 'Should contain number');
  assert.ok(hasSymbol, 'Should contain symbol');

  // Test password strength validation
  const strength = validatePasswordStrength(pwd1);
  assert.ok(strength.valid, 'Generated password should be valid according to strength rules');

  console.log('✓ generateSecurePassword tests passed');
}

try {
  testGenerateSecurePassword();
  process.exit(0);
} catch (error) {
  console.error('Test failed:', error);
  process.exit(1);
}
