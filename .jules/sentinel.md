# Sentinel Security Journal 🛡️

## 2025-06-15 - [CRITICAL] WAF Bypass via Middleware Ordering
**Vulnerability:** The Web Application Firewall (WAF) middleware was placed before the body-parsing middleware (`express.json()`).
**Learning:** Because `express.json()` hadn't run yet, `req.body` was `undefined` when the WAF inspected it. The WAF logic `JSON.stringify(req.body)` resulted in the string `"undefined"`, which bypassed all regex-based security patterns for SQL injection, XSS, etc., in the request body.
**Prevention:** Always order body-parsing middleware before any security middleware that inspects the request body.
