const Module = require('module');
const originalRequire = Module.prototype.require;

// Mock missing or broken modules
Module.prototype.require = function(path) {
  if (path === 'argon2') {
    return {
      hash: async () => 'mocked_hash',
      verify: async () => true
    };
  }
  if (path === 'bcryptjs') {
     return {
        hash: async () => 'mocked_bcrypt_hash',
        compare: async () => true
     };
  }
  return originalRequire.apply(this, arguments);
};

const { generateSecurePassword } = require('../middleware/security');
const { SelfServiceRecovery } = require('../middleware/accountLockout');

function testGenerateSecurePassword() {
  console.log('Testing generateSecurePassword...');
  for (let i = 0; i < 5; i++) {
    const password = generateSecurePassword(24);
    console.log(`Generated Password ${i + 1}: ${password}`);

    // Check length
    if (password.length !== 24) {
      throw new Error(`Invalid password length: expected 24, got ${password.length}`);
    }

    // Check for character types
    const hasUpper = /[A-Z]/.test(password);
    const hasLower = /[a-z]/.test(password);
    const hasNumber = /[0-9]/.test(password);
    const hasSymbol = /[!@#$%^&*()_+\-=\[\]{}|;:,.<>?]/.test(password);

    if (!hasUpper || !hasLower || !hasNumber || !hasSymbol) {
      throw new Error(`Password missing required character types: ${password}`);
    }
  }
  console.log('✓ generateSecurePassword tests passed');
}

function testInitiateSMSReset() {
  console.log('\nTesting initiateSMSReset...');
  for (let i = 0; i < 5; i++) {
    const result = SelfServiceRecovery.initiateSMSReset('+1234567890');
    console.log(`Generated OTP ${i + 1}: ${result.otp}`);

    if (result.otp.length !== 6) {
      throw new Error(`Invalid OTP length: expected 6, got ${result.otp.length}`);
    }

    if (!/^\d{6}$/.test(result.otp)) {
      throw new Error(`OTP is not a 6-digit number: ${result.otp}`);
    }
  }
  console.log('✓ initiateSMSReset tests passed');
}

try {
  testGenerateSecurePassword();
  testInitiateSMSReset();
  console.log('\nAll security verification tests passed! 🛡️');
} catch (error) {
  console.error('\nSecurity verification failed:');
  console.error(error.message);
  process.exit(1);
}
