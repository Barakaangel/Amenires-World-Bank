## 2026-07-05 - WAF Bypass via Middleware Ordering
**Vulnerability:** The Web Application Firewall (`wafMiddleware`) was positioned before the body-parsing middlewares (`express.json()` and `express.urlencoded()`). Because Express processes middleware sequentially, `req.body` was `undefined` when the WAF ran, allowing malicious payloads in the request body to bypass security regex checks.
**Learning:** Security middleware that inspects request content is only as effective as the data available to it at execution time. Ordering matters critically in Express: content-aware filters MUST follow the parsers that populate the data they inspect.
**Prevention:** Adopt a 'Tiered Middleware Ordering' strategy.
1. **Tier 1 (Pre-Parsing):** stateless/cheap checks (IP filtering, global rate limiting, request size limits) to mitigate DoS.
2. **Tier 2 (Parsing):** `express.json()`, `express.urlencoded()`.
3. **Tier 3 (Post-Parsing):** content-aware checks (WAF, sanitization, input validation).
