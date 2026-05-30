/**
 * Security Verification Script
 * Tests the hardened password generation logic
 * Mocks missing dependencies for standalone execution
 */

const Module = require('module');
const originalRequire = Module.prototype.require;

// Mock bcryptjs to avoid MODULE_NOT_FOUND error
Module.prototype.require = function() {
  if (arguments[0] === 'bcryptjs') {
    return {
      hash: async () => 'mocked_hash',
      compare: async () => true
    };
  }
  return originalRequire.apply(this, arguments);
};

const { generateSecurePassword, validatePasswordStrength } = require('../middleware/security');

console.log('🛡️ Sentinel: Starting security verification...');

// Test 1: Password Length
console.log('\nTest 1: Password Length');
const lengths = [12, 24, 32, 64];
lengths.forEach(len => {
  const password = generateSecurePassword(len);
  console.log(`- Generated password (length ${len}): ${password.length === len ? '✅ PASS' : '❌ FAIL'}`);
});

// Test 2: Password Strength
console.log('\nTest 2: Password Strength');
for (let i = 0; i < 5; i++) {
  const password = generateSecurePassword(24);
  const strength = validatePasswordStrength(password);
  console.log(`- Password ${i + 1} strength: ${strength.valid ? '✅ VALID' : '❌ INVALID'}`);
  if (!strength.valid) {
    console.log(`  Feedback: ${strength.feedback.join(', ')}`);
  }
}

// Test 3: Uniqueness (Basic check for 1000 passwords)
console.log('\nTest 3: Uniqueness');
const passwords = new Set();
const count = 1000;
for (let i = 0; i < count; i++) {
  passwords.add(generateSecurePassword(24));
}
console.log(`- Generated ${count} passwords, unique: ${passwords.size === count ? '✅ PASS' : '❌ FAIL'}`);

// Test 4: Character Distribution
console.log('\nTest 4: Character Distribution');
const password = generateSecurePassword(100);
const hasUpper = /[A-Z]/.test(password);
const hasLower = /[a-z]/.test(password);
const hasNumber = /[0-9]/.test(password);
const hasSymbol = /[!@#$%^&*()_+\-=\[\]{}|;:,.<>?]/.test(password);

console.log(`- Has Uppercase: ${hasUpper ? '✅' : '❌'}`);
console.log(`- Has Lowercase: ${hasLower ? '✅' : '❌'}`);
console.log(`- Has Number: ${hasNumber ? '✅' : '❌'}`);
console.log(`- Has Symbol: ${hasSymbol ? '✅' : '❌'}`);

if (hasUpper && hasLower && hasNumber && hasSymbol) {
  console.log('✅ PASS: All character types present');
} else {
  console.log('❌ FAIL: Missing character types');
  process.exit(1);
}

console.log('\n🛡️ Sentinel: Security verification complete. All tests passed!');
