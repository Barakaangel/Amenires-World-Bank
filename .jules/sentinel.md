## 2025-06-22 - WAF Bypass via Middleware Ordering
**Vulnerability:** The Web Application Firewall (WAF) middleware was placed before the body-parsing middleware (`express.json()`).
**Learning:** In Express.js, middleware executes sequentially. If a WAF that inspects `req.body` is placed before the body is parsed, `req.body` will be `undefined`. `JSON.stringify(undefined)` returns `undefined`, which the WAF's regex checks would skip, effectively bypassing the firewall for all JSON payloads.
**Prevention:** Always ensure that any middleware requiring access to the request body is placed after the appropriate body-parsing middleware.
