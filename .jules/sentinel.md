## 2025-05-22 - [HIGH] Insecure Randomness in Password Generation
**Vulnerability:** `generateSecurePassword` used `Math.random()` for character selection and `Array.prototype.sort()` with a random comparator for shuffling.
**Learning:** `Math.random()` is not cryptographically secure, and the sort-shuffle pattern is biased. These patterns make generated "secure" passwords potentially predictable.
**Prevention:** Always use `crypto.randomInt()` or `crypto.randomBytes()` for security-sensitive random values. Use the Fisher-Yates algorithm for unbiased shuffling.
