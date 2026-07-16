## 2024-07-16 - WAF Bypass via Middleware Ordering
**Vulnerability:** WAF (Web Application Firewall) bypass for JSON payloads.
**Learning:** In Express.js, if security middleware that inspects `req.body` is placed *before* the body-parsing middleware (like `express.json()`), `req.body` will be `undefined` at the time of inspection. Malicious JSON payloads skip regex checks because `JSON.stringify(undefined)` returns a literal `"undefined"`, which rarely matches attack patterns.
**Prevention:** Always ensure Tier 3 (Parsing) precedes Tier 4 (WAF/Sanitization/Validation) in the middleware stack. Place `express.json()` and `express.urlencoded()` before any content inspection logic.
