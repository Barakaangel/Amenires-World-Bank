# Sentinel Security Journal 🛡️

## 2025-06-15 - WAF Bypass via Middleware Ordering
**Vulnerability:** The Web Application Firewall (WAF) middleware was placed before the body-parsing middleware (`express.json()`) in `server.js`.
**Learning:** In Express.js, middleware that inspects `req.body` must be ordered *after* the body has been parsed. If placed before, `req.body` is `undefined`, and security checks on the request body are silently skipped.
**Prevention:** Always ensure body-parsers are initialized before any security middleware that needs to inspect the payload. Add integration tests that specifically send malicious payloads in the request body to verify WAF effectiveness.
