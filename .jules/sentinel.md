# Sentinel's Security Journal - Amenires World Bank

## 2026-05-24 - Cryptographically Insecure Randomness
**Vulnerability:** Use of `Math.random()` for security-sensitive logic (passwords, OTPs, transaction references).
**Learning:** `Math.random()` in Node.js is not cryptographically secure and its output can be predictable, which is a major risk for financial systems.
**Prevention:** Always use the Node.js `crypto` module, specifically `crypto.randomInt` or `crypto.randomBytes`, for any security-sensitive random value generation. Implement Fisher-Yates shuffling for cryptographically secure permutations.
