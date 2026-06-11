# Sentinel's Security Journal - Amenires World Bank

## 2026-06-05 - WAF Bypass via Middleware Ordering
**Vulnerability:** The Web Application Firewall (WAF) was implemented as a middleware that inspected `req.body`. However, it was placed *before* the body-parsing middleware (`express.json()` and `express.urlencoded()`) in `server.js`. This meant `req.body` was `undefined` when the WAF executed, allowing malicious JSON payloads to bypass all regex-based security filters.

**Learning:** Express middleware executes in the order it is defined. Security middleware that relies on the request body must always be placed after the body-parser. `JSON.stringify(undefined)` returns `undefined` (the value, not a string), which causes regex tests on the combined input to skip the body entirely.

**Prevention:** Always verify the middleware stack order. Ensure data sanitization and inspection middleware (WAF, XSS filters, etc.) occur after the data has been parsed into the `req` object. Add logic tests to verify that security filters are actually seeing the intended data.
