# Sentinel Security Journal 🛡️

## 2026-06-15 - WAF Bypass via Middleware Misordering
**Vulnerability:** The Web Application Firewall (WAF) middleware was positioned before the body-parsing middleware (`express.json()`). Because the WAF inspected `req.body` to detect SQL injection and XSS patterns, and `req.body` is `undefined` before parsing, the WAF was blind to all malicious payloads in the request body.
**Learning:** In Express.js, the order of middleware is critical. Any middleware that relies on the request body (like WAFs, sanitizers, or validators) must be placed after the body parser.
**Prevention:** Always ensure `express.json()` and `express.urlencoded()` are at the top of the middleware stack, followed by sanitization and then security inspection (WAF). Use logic tests or integration tests that specifically target the body to verify protection.
