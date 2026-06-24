## 2025-06-15 - [WAF Bypass via Middleware Ordering]
**Vulnerability:** The Web Application Firewall (`wafMiddleware`) was ordered before the body-parsing middleware (`express.json()`) in `server.js`.
**Learning:** In Express.js, if a middleware that inspects `req.body` runs before the body-parser, `req.body` will be `undefined`. For the WAF, `JSON.stringify(undefined)` returns a literal `undefined`, which does not trigger regex matches for malicious patterns, effectively bypassing security checks for JSON payloads.
**Prevention:** Always ensure that security middleware intended to inspect request bodies is placed after body-parsing middleware in the Express app stack.
