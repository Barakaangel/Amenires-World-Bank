# 🛡️ Sentinel Security Journal - Amenires World Bank

## 2026-06-15 - WAF Bypass via Middleware Ordering
**Vulnerability:** The Web Application Firewall (WAF) was positioned before the body-parsing middleware (`express.json()`) in `server.js`.
**Learning:** In Express.js, middleware that inspects `req.body` (like a regex-based WAF) must be ordered *after* the body has been parsed. When ordered before, `req.body` is unpopulated, causing the WAF to miss all malicious payloads delivered in JSON or URL-encoded bodies.
**Prevention:** Always ensure that body-parsers are initialized before any security middleware that depends on inspecting the request body. Add integration tests that specifically send malicious payloads in JSON format to verify WAF effectiveness.
