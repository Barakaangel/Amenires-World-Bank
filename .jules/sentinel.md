## 2026-05-31 - [Hardened Secure Password Generation]
**Vulnerability:** Insecure randomness in `generateSecurePassword` utility.
**Learning:** Using `Math.random()` for security-sensitive logic like password generation or token creation is a significant risk as it is not cryptographically secure. Furthermore, biased shuffle methods like `.sort(() => Math.random() - 0.5)` can lead to predictable patterns in generated strings.
**Prevention:** Always use the Node.js `crypto` module (e.g., `crypto.randomInt`, `crypto.randomBytes`) for any logic involving secrets. Implement a cryptographically secure Fisher-Yates shuffle for shuffling security-sensitive arrays.
