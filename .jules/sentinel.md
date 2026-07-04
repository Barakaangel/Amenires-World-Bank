# Sentinel Security Journal

## 2026-07-04 - WAF Bypass via Middleware Ordering
**Vulnerability:** The Web Application Firewall (`wafMiddleware`) was ordered before the body-parsing middleware (`express.json()`). This resulted in `req.body` being `undefined` when the WAF executed, causing it to skip inspection of JSON payloads.
**Learning:** `JSON.stringify(undefined)` returns the string `"undefined"`, which fails to match typical attack patterns in the WAF regex rules. Even if it matched, it wouldn't be checking the actual malicious content.
**Prevention:** Always place content-inspecting middlewares (WAF, sanitization) AFTER body-parsing middlewares. Use a 'tiered' middleware approach: 1. Connection/IP checks, 2. Global rate limiting, 3. Request size limits, 4. Body parsing, 5. WAF/Content inspection, 6. Route-specific logic.

## 2026-07-04 - Insecure Randomness in Password Generation
**Vulnerability:** The `generateSecurePassword` function used `Math.random()`, which is not cryptographically secure and can be predictable.
**Learning:** Secure random data is essential for any security-sensitive operation like password generation or token creation.
**Prevention:** Use `crypto.randomInt` or `crypto.randomBytes` for any logic involving secrets, passwords, or security tokens. Avoid `Math.random()` in security contexts.
