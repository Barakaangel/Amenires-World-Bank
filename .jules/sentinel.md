## 2025-05-14 - WAF Bypass via Middleware Ordering
**Vulnerability:** WAF bypass for JSON and URL-encoded payloads.
**Learning:** In Express, `wafMiddleware` placed before `express.json()` or `express.urlencoded()` results in `req.body` being `undefined`. Since the WAF rules in `infrastructureHardening.js` use `JSON.stringify(req.body)`, the inspection becomes `JSON.stringify(undefined)` which is the string `"undefined"`, effectively skipping all regex checks for malicious payloads.
**Prevention:** Always ensure Tier 4 inspection (WAF, Sanitization) follows Tier 3 parsing (Body Parser) in the middleware stack.
