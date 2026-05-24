# Sentinel Security Journal

## 2026-05-21 - [Secure Randomness for Password Generation]
**Vulnerability:** Use of `Math.random()` for password generation and shuffling, which is not cryptographically secure.
**Learning:** `Math.random()` provides predictable values and should never be used for security-sensitive operations. `crypto.randomInt` and proper shuffling algorithms like Fisher-Yates are required.
**Prevention:** Always use the Node.js `crypto` module for generating secrets and tokens. Implement Fisher-Yates for secure shuffling instead of insecure `.sort(() => Math.random() - 0.5)`.
