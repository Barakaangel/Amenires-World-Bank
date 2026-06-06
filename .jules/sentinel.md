## 2026-06-06 - [WAF Bypass via Middleware Ordering]
**Vulnerability:** The Web Application Firewall (WAF) was bypassed by malicious payloads in the request body because it executed before the body-parsing middleware (`express.json()`).
**Learning:** In Express.js, `req.body` is only populated after a body-parser middleware runs. If security middleware that inspects the body is placed before the parser, it will see an undefined body and fail to detect threats.
**Prevention:** Always register body-parsing middleware before any security middleware (WAF, validation, etc.) that needs to inspect the request payload. Add defensive fallbacks (e.g., `req.body || {}`) in the middleware logic to handle cases where the body might be missing.
