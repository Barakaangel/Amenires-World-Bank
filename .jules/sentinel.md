# Sentinel Security Journal

## 2025-06-15 - WAF Bypass via Middleware Ordering
**Vulnerability:** The `wafMiddleware` was positioned before `express.json()` in the middleware stack.
**Learning:** In Express.js, `req.body` is only populated after a body-parser middleware has run. If a security middleware that inspects the body runs before the parser, it will be inspecting `undefined`, effectively bypassing all body-based security checks.
**Prevention:** Always ensure body-parsing middleware is placed before any security middleware that needs to inspect the request body.
