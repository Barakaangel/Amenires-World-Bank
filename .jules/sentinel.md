## 2026-07-14 - [WAF Bypass via Middleware Ordering]
**Vulnerability:** WAF rules were being bypassed for JSON payloads because the `wafMiddleware` was positioned before the `express.json()` body-parser.
**Learning:** If the WAF runs before the body is parsed, `req.body` is undefined. A WAF that checks `JSON.stringify(req.body)` will then be inspecting the string "undefined", effectively skipping regex checks for any malicious data sent in the actual request body.
**Prevention:** Always ensure that body-parsing middleware (Tier 3) precedes content-inspection and sanitization middleware (Tier 4) in the Express stack.
