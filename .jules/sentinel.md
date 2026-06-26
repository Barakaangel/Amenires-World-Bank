## 2026-06-26 - [WAF Bypass via Middleware Ordering]
**Vulnerability:** The Web Application Firewall (WAF) middleware was placed BEFORE the body-parser middleware (`express.json()`). This caused the WAF to inspect an unparsed `req.body` (undefined), effectively bypassing all regex-based security checks for JSON payloads.
**Learning:** In Express.js, middleware that relies on `req.body` MUST be placed after the appropriate body-parsing middleware. `JSON.stringify(undefined)` results in the string `"undefined"`, which rarely matches attack patterns intended for actual data structures.
**Prevention:** Always ensure body-parsing and other input-enriching middleware are ordered before security inspection middleware that depends on that input.
