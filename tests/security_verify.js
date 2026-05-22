/**
 * Standalone Security Verification Script
 * Verifies that secure randomness refactoring works as expected.
 */

// Mock missing dependencies
const Module = require('module');
const originalRequire = Module.prototype.require;
Module.prototype.require = function(path) {
  if (path === 'bcryptjs') {
    return {
      hash: async (pw) => 'hashed_' + pw,
      compare: async (pw, hash) => hash === 'hashed_' + pw
    };
  }
  return originalRequire.apply(this, arguments);
};

const { generateSecurePassword, validatePasswordStrength } = require('../middleware/security');
const { SelfServiceRecovery } = require('../middleware/accountLockout');

console.log('--- Security Verification ---');

// 1. Verify Password Generation
console.log('\n1. Testing generateSecurePassword:');
try {
  const password = generateSecurePassword(32);
  console.log(`Generated Password: ${password}`);
  console.log(`Length: ${password.length}`);

  const strength = validatePasswordStrength(password);
  console.log('Strength Check:', strength.valid ? 'PASSED' : 'FAILED');
  if (!strength.valid) {
    console.log('Feedback:', strength.feedback);
  }
} catch (error) {
  console.error('Error in generateSecurePassword:', error);
}

// 2. Verify SMS OTP Generation
console.log('\n2. Testing initiateSMSReset (OTP generation):');
try {
  const result = SelfServiceRecovery.initiateSMSReset('+1234567890');
  console.log(`Generated OTP: ${result.otp}`);
  console.log(`OTP Length: ${result.otp.length}`);

  const isSixDigits = /^\d{6}$/.test(result.otp);
  console.log('Format Check (6 digits):', isSixDigits ? 'PASSED' : 'FAILED');
} catch (error) {
  console.error('Error in initiateSMSReset:', error);
}

console.log('\n--- Verification Complete ---');
