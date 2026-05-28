## 2024-05-22 - Insecure Randomness in Security Utilities
**Vulnerability:** Use of `Math.random()` and biased `Array.sort()` for generating and shuffling passwords in `middleware/security.js`.
**Learning:** Even dedicated security middleware can harbor insecure patterns if developers default to standard language features over cryptographic libraries.
**Prevention:** Always use Node.js `crypto` module (specifically `crypto.randomInt` or `crypto.randomBytes`) for any logic involving passwords, tokens, or encryption. Implement Fisher-Yates shuffle for unbiased array randomization.
