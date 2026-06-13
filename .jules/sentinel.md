# 🛡️ Sentinel Security Journal

## 2026-06-02 - [WAF Bypass via Middleware Ordering]
**Vulnerability:** The Web Application Firewall (WAF) was unable to inspect JSON request bodies, allowing malicious payloads (SQLi, XSS) to bypass security checks.
**Learning:** In Express.js, middleware that inspects `req.body` must be placed AFTER body-parsing middleware (`express.json()`, `express.urlencoded()`). If ordered before, `req.body` is undefined, and the WAF effectively skips inspection for the body.
**Prevention:** Always ensure security middleware that relies on parsed request data is positioned after the appropriate parsers in the middleware stack.
