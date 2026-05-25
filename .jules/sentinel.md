# Sentinel Security Journal - Amenires World Bank

## 2026-05-24 - [Insecure Randomness in Password Generation]
**Vulnerability:** The `generateSecurePassword` utility was using `Math.random()` for both character selection and shuffling (`.sort(() => Math.random() - 0.5)`).
**Learning:** `Math.random()` in Node.js (V8) is not cryptographically secure as it uses a pseudo-random number generator (PRNG) that can be predictable if enough samples are collected. Furthermore, the common shuffle pattern `.sort(() => Math.random() - 0.5)` is biased and does not produce a uniform distribution.
**Prevention:** Always use the `crypto` module for security-sensitive random numbers. Specifically, `crypto.randomInt` should be used for selecting indices and for implementing a proper Fisher-Yates shuffle algorithm to ensure uniform distribution and cryptographic strength.
