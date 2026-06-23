# Sentinel Security Journal

## 2025-06-15 - WAF Bypass via Middleware Ordering
**Vulnerability:** The Web Application Firewall (WAF) middleware was placed before the body-parser in the Express middleware stack.
**Learning:** In Express, `req.body` is populated by body-parsing middleware (like `express.json()`). If a WAF that inspects the body is placed before the parser, `req.body` will be `undefined`, and any security checks against it will be skipped, allowing malicious payloads to bypass the WAF.
**Prevention:** Always ensure that body-parsing middleware is placed before any middleware that needs to inspect the request body, such as WAFs, data sanitizers, or validation logic.
