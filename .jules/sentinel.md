# Sentinel Security Journal 🛡️

## 2026-05-23 - Hardening Random Number Generation
**Vulnerability:** Use of `Math.random()` for security-sensitive logic including password generation and OTPs.
**Learning:** `Math.random()` in Node.js is not cryptographically secure and can be predictable if the internal state is recovered. For banking systems, this is a critical weakness.
**Prevention:** Always use the Node.js `crypto` module, specifically `crypto.randomInt()` or `crypto.randomBytes()`, for any secrets, tokens, or identifiers that require unpredictability. Implement Fisher-Yates shuffle with a CSPRNG for shuffling.
