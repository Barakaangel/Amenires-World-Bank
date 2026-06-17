# Sentinel Security Journal

## 2026-06-15 - WAF Bypass via Middleware Ordering
**Vulnerability:** The Web Application Firewall (wafMiddleware) was positioned before the body-parsing middleware (express.json()) in the Express middleware stack.
**Learning:** In Express.js, req.body is undefined until a body-parser middleware executes. Any security middleware that inspects req.body must be placed AFTER the body-parser to be effective against malicious payloads in the request body.
**Prevention:** Always ensure that WAF, input validation, and sanitization middlewares are ordered after the request body has been parsed, while ensuring the body-parser itself has strict size limits to prevent DoS attacks.
