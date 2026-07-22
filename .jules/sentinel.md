# Sentinel Security Journal

## 2026-07-22 - [WAF Bypass via Middleware Ordering]
**Vulnerability:** WAF bypass was possible because `wafMiddleware` was configured before body parsing middleware (such as `express.json()` and `express.urlencoded()`).
**Learning:** When the WAF middleware runs before body parsing, `req.body` is `undefined`. Standard validation and security checks using `JSON.stringify(req.body)` resulted in checking the string `"undefined"`, which bypassed all regex validation for malicious JSON payloads.
**Prevention:** Always place body parsing middleware in early tiers before running any input scanning, WAF, or sanitization middleware so that `req.body` is fully populated.

## 2026-07-22 - [Insecure Pseudo-Random Password Generation]
**Vulnerability:** Password generator `generateSecurePassword` in `middleware/security.js` relied on `Math.random()` for choosing character indices and sorting (shuffling) characters.
**Learning:** `Math.random()` is not cryptographically secure and uses a predictable pseudo-random number generator (PRNG) algorithm. Passwords generated this way can be predicted if the internal state of the PRNG is reconstructed.
**Prevention:** Use Node's built-in `crypto.randomInt()` for choosing random array/string indices, and implement a cryptographically secure array shuffle (like Fisher-Yates shuffle utilizing `crypto.randomInt`) to construct random strings.
