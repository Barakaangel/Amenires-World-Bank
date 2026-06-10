# Sentinel's Security Journal - Amenires World Bank

## 2026-06-10 - WAF Bypass via Middleware Ordering
**Vulnerability:** The Web Application Firewall (WAF) middleware was placed before the body-parsing middleware (`express.json()`). This caused the WAF to inspect an unparsed/undefined `req.body`, effectively bypassing all body-based security checks (SQLi, XSS, Command Injection) for JSON payloads.

**Learning:** In Express.js, middleware order is critical. Security middleware that relies on the request body MUST be placed after the body-parser. Otherwise, it operates on empty or unparsed data, providing a false sense of security.

**Prevention:** Always verify that security filters are positioned after the necessary data-population middleware. Added a specific comment in `server.js` to prevent future regressions.
