// Mock dependencies for testing
const Module = require('module');
const originalRequire = Module.prototype.require;

Module.prototype.require = function(path) {
  if (path === 'bcryptjs') {
    return {
      hash: async () => 'mocked_hash',
      compare: async () => true
    };
  }
  return originalRequire.apply(this, arguments);
};

const { generateSecurePassword, validatePasswordStrength } = require('../middleware/security');
const assert = require('assert');

function testGenerateSecurePassword() {
  console.log('Testing generateSecurePassword...');

  const length = 32;
  const password = generateSecurePassword(length);

  console.log(`Generated password: ${password}`);

  // Check length
  assert.strictEqual(password.length, length, 'Password length should match requested length');

  // Check strength
  const strength = validatePasswordStrength(password);
  assert.strictEqual(strength.valid, true, 'Generated password should be valid by strength rules');
  assert.strictEqual(strength.score >= 4, true, 'Generated password should have a high score');

  // Check variety
  assert.ok(/[A-Z]/.test(password), 'Should contain uppercase');
  assert.ok(/[a-z]/.test(password), 'Should contain lowercase');
  assert.ok(/[0-9]/.test(password), 'Should contain numbers');
  assert.ok(/[!@#$%^&*()_+\-=\[\]{}|;:,.<>?]/.test(password), 'Should contain symbols');

  // Run multiple times to check for consistent success
  for (let i = 0; i < 100; i++) {
    const pwd = generateSecurePassword(24);
    assert.strictEqual(pwd.length, 24);
    const s = validatePasswordStrength(pwd);
    if (!s.valid) {
        throw new Error(`Failed on iteration ${i}: ${pwd} - ${s.feedback.join(', ')}`);
    }
  }

  console.log('✓ generateSecurePassword tests passed');
}

try {
  testGenerateSecurePassword();
  console.log('\nAll security verification tests passed! 🛡️');
} catch (error) {
  console.error('\n❌ Security verification tests failed:');
  console.error(error);
  process.exit(1);
}
