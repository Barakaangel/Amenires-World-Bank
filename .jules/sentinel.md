## 2026-06-15 - [WAF Bypass via Middleware Ordering]
**Vulnerability:** The Web Application Firewall (WAF) was positioned before the body-parsing middleware (`express.json()`) in `server.js`. This caused the WAF to inspect `req.body` while it was still `undefined`, effectively bypassing all security regex checks for JSON payloads.

**Learning:** In Express.js, middleware that inspects the request body must be ordered *after* the body-parser. If `JSON.stringify()` is called on an unparsed (undefined) body, it returns `"undefined"`, which will not trigger security patterns (like SQLi or XSS) designed to find malicious strings in JSON data.

**Prevention:** Always ensure that security inspection middleware (WAF, input sanitization, etc.) is placed after the middleware that populates the data it intends to inspect. Maintain a documented "Golden Path" for middleware ordering: Security Headers -> DoS Protection (Rate Limiting) -> Body Parsing -> Security Inspection (WAF/Sanitization) -> Routing.
