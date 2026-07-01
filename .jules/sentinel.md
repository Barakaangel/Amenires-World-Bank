## 2026-07-01 - [CRITICAL] WAF Bypass via Middleware Ordering
**Vulnerability:** The Web Application Firewall (WAF) was positioned before the body-parsing middleware (`express.json()`). This allowed malicious JSON payloads to bypass all WAF regex checks because `req.body` was unparsed (undefined) at the time of inspection.

**Learning:** `JSON.stringify(undefined)` returns the literal string `"undefined"`, which fails to trigger security regex patterns designed for SQLi, XSS, and other injection attacks. Middleware that relies on request content must always be placed after the appropriate parsers.

**Prevention:** Always place content-based security filters (WAF, sanitization, schema validation) after body-parsers. Use a "Tiered Middleware Stack" pattern: 1. Cheap/Metadata checks (IP filter, global rate limit, size limit), 2. Parsers (Body, Cookie), 3. Expensive/Content checks (WAF, Auth, Sanitization).
