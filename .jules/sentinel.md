## 2025-05-15 - [WAF Bypass via Middleware Ordering]
**Vulnerability:** WAF bypass for JSON/URL-encoded payloads.
**Learning:** In Express.js, `req.body` is `undefined` until body-parsing middleware (`express.json()`, `express.urlencoded()`) runs. Placing a WAF that inspects `req.body` before these parsers causes it to skip checks on the request body, effectively blinding it to injection attacks in POST/PUT requests.
**Prevention:** Always place content-inspection middleware (WAF, sanitizers, validation) AFTER body-parsing middleware, but keep connection-level checks (IP filtering, rate limiting, size limits) BEFORE parsing to protect against DoS.
