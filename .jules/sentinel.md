# Sentinel Security Journal

## 2025-05-15 - [Initial Discovery]
**Vulnerability:** Multiple instances of insecure randomness using `Math.random()` for passwords, OTPs, and IDs.
**Learning:** The codebase relies on `Math.random()` in several critical security functions, including password generation and account recovery OTPs.
**Prevention:** Always use Node.js `crypto.randomInt()` or `crypto.randomBytes()` for security-sensitive random values.

## 2025-05-15 - [WAF Middleware Ordering]
**Vulnerability:** WAF middleware is placed before body-parsing middleware in `server.js`.
**Learning:** Middleware execution order is critical; WAF cannot inspect `req.body` if it hasn't been parsed yet.
**Prevention:** Ensure body-parsing middleware (`express.json()`) is placed before security middleware that inspects the request body.
