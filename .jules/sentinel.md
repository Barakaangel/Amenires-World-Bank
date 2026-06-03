## 2025-05-15 - Insecure PRNG for Password Generation
**Vulnerability:** The `generateSecurePassword` function used `Math.random()` for character selection and array shuffling.
**Learning:** `Math.random()` is not cryptographically secure and can lead to predictable passwords. The common `.sort(() => Math.random() - 0.5)` pattern is also biased and insecure for shuffling.
**Prevention:** Always use the Node.js `crypto` module (`crypto.randomInt` or `crypto.randomBytes`) for security-sensitive random data and implement the Fisher-Yates shuffle algorithm for unbiased randomization.
