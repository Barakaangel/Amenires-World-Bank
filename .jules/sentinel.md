# Sentinel's Security Journal

## 2026-06-09 - WAF Bypass via Middleware Ordering
**Vulnerability:** The Web Application Firewall (WAF) middleware was placed before the body-parsing middleware (`express.json()` and `express.urlencoded()`) in `server.js`.
**Learning:** In Express.js, middleware that inspects the request body (`req.body`) will see it as `undefined` if it runs before the body-parsing middleware. This allowed malicious payloads in JSON or URL-encoded formats to bypass the WAF's regex-based checks.
**Prevention:** Always ensure that security middleware which requires access to the request body is placed *after* the body parsers in the middleware stack.
