## 2026-06-07 - WAF Bypass via Middleware Ordering
**Vulnerability:** The Web Application Firewall (WAF) middleware was positioned before the body-parsing middleware (`express.json()`) in `server.js`.
**Learning:** Middleware that inspects `req.body` must be placed after the body parser. When placed before, `req.body` is undefined or empty for JSON payloads, allowing malicious content (SQLi, XSS) to bypass security checks.
**Prevention:** Always ensure security interceptors that require parsed input are ordered after the appropriate parsers in the Express middleware stack.
