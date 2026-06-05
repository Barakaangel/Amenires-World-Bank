# Sentinel Security Journal

## 2026-06-15 - [Persistent Insecure RNG in Security Middleware]
**Vulnerability:** The `generateSecurePassword` function in `middleware/security.js` was using `Math.random()` for both character selection and shuffling, despite previous documentation suggesting the system was hardened.
**Learning:** Security hardening can be superficial or regressed if not backed by cryptographically secure implementations (CSPRNG). Shuffling using `.sort(() => Math.random() - 0.5)` is biased and insecure for cryptographic purposes.
**Prevention:** Always use Node.js `crypto.randomInt()` or `crypto.randomBytes()` for security-sensitive random values. Implement the Fisher-Yates shuffle algorithm for unbiased randomization.
