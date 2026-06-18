# 🛡️ Sentinel Security Journal - Amenires World Bank

This journal records critical security learnings and vulnerability patterns discovered in the Amenires World Bank codebase.

## 2026-06-15 - WAF Bypass via Middleware Ordering
**Vulnerability:** The Web Application Firewall (wafMiddleware) was positioned before the body-parsing middleware (express.json()).
**Learning:** In Express.js, if a middleware that inspects `req.body` runs before the body-parser, `req.body` will be undefined. The WAF was performing `JSON.stringify(req.body)`, which resulted in the string `"undefined"`, effectively bypassing all regex-based security checks for JSON payloads.
**Prevention:** Always ensure that body-parsing middleware is executed before any security middleware that needs to inspect the request body.
