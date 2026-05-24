// Mock bcryptjs since it's missing and not needed for this test
const Module = require('module');
const originalRequire = Module.prototype.require;
Module.prototype.require = function(path) {
  if (path === 'bcryptjs') {
    return {
      hash: async () => 'hashed',
      compare: async () => true
    };
  }
  return originalRequire.apply(this, arguments);
};

const { generateSecurePassword, validatePasswordStrength } = require('../middleware/security');

function testPasswordGeneration() {
  console.log('Testing Secure Password Generation...');

  for (let i = 0; i < 10; i++) {
    const length = 16 + i;
    const password = generateSecurePassword(length);
    const strength = validatePasswordStrength(password);

    console.log(`Password ${i+1}: ${password} (Length: ${password.length}, Valid: ${strength.valid})`);

    if (password.length !== length) {
      throw new Error(`Expected length ${length}, but got ${password.length}`);
    }

    if (!strength.valid) {
      throw new Error(`Password strength validation failed for: ${password}`);
    }
  }

  console.log('✓ Secure Password Generation tests passed!');
}

try {
  testPasswordGeneration();
} catch (error) {
  console.error('Test failed:', error.message);
  process.exit(1);
}
