# 🛡️ Sentinel Security Journal

## 2026-06-15 - WAF Bypass via Middleware Ordering
**Vulnerability:** The Web Application Firewall (WAF) was positioned before the body-parsing middleware (`express.json()`).
**Learning:** In Express.js, `req.body` is undefined until a body-parser middleware executes. If a WAF relies on inspecting `req.body` but is ordered before the parser, `JSON.stringify(req.body)` returns "undefined", effectively bypassing all regex-based inspections for JSON payloads.
**Prevention:** Always order security middleware that inspects request bodies (WAF, input sanitizers) *after* the body-parser middleware, but *after* initial DoS protections like request size limits and rate limiters.
