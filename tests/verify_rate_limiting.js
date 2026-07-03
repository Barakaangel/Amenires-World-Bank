/**
 * Verification script for Rate Limiting implementation
 */
const fs = require('fs');
const path = require('path');

console.log('--- Starting Rate Limiting Implementation Verification ---');

// Check pro-server.js
console.log('\nChecking pro-server.js...');
const proContent = fs.readFileSync(path.join(__dirname, '../pro-server.js'), 'utf8');
const proExpected = [
    'const rateLimit = require(\'express-rate-limit\')',
    'const authLimiter = rateLimit({',
    'const apiLimiter = rateLimit({',
    'app.post(\'/api/auth/signup\', authLimiter,',
    'app.post(\'/api/auth/login\', authLimiter,',
    'app.get(\'/api/auth/me\', authLimiter,',
    'app.post(\'/api/auth/logout\', authLimiter,',
    'app.get(\'/api/user/profile\', apiLimiter,',
    'app.get(\'/api/accounts\', apiLimiter,',
    'app.get(\'/api/transactions\', apiLimiter,',
    'app.post(\'/api/transactions\', apiLimiter,'
];

proExpected.forEach(str => {
    if (proContent.includes(str)) {
        console.log(`✅ Found: ${str}`);
    } else {
        console.error(`❌ NOT FOUND: ${str}`);
        process.exit(1);
    }
});

// Check server-full.js
console.log('\nChecking server-full.js...');
const fullContent = fs.readFileSync(path.join(__dirname, '../server-full.js'), 'utf8');
const fullExpected = [
    'const rateLimit = require(\'express-rate-limit\')',
    'const authLimiter = rateLimit({',
    'const apiLimiter = rateLimit({',
    'const sensitiveLimiter = rateLimit({',
    'app.use(\'/api/\', apiLimiter)',
    'app.post(\'/api/auth/signup\', authLimiter,',
    'app.post(\'/api/auth/login\', authLimiter,',
    'app.post(\'/api/transfers\', sensitiveLimiter,'
];

fullExpected.forEach(str => {
    if (fullContent.includes(str)) {
        console.log(`✅ Found: ${str}`);
    } else {
        console.error(`❌ NOT FOUND: ${str}`);
        process.exit(1);
    }
});

if (fullContent.includes('const rateLimiter = new Map()') || fullContent.includes('const rateLimiterMiddleware')) {
    console.error('❌ FAIL: Old custom rate limiting logic still present in server-full.js');
    process.exit(1);
} else {
    console.log('✅ PASS: Old custom rate limiting logic removed from server-full.js');
}

console.log('\n--- All Rate Limiting Verification Checks Passed! ---');
