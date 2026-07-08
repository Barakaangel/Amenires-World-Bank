## 2026-07-08 - WAF Bypass via Middleware Ordering
**Vulnerability:** The Web Application Firewall (`wafMiddleware`) was blind to malicious payloads in the request body because it was positioned before the body-parsing middleware (`express.json()`). Since `req.body` was not yet populated, `JSON.stringify(req.body)` returned `undefined`, causing the WAF to skip regex inspection for all POST/PUT payloads.

**Learning:** Middleware execution order is critical in Express. Content-inspection security layers (WAF, Sanitizers) MUST be placed after the request body has been parsed, but ideally before any business logic or database interaction.

**Prevention:** Use a tiered middleware architecture. Ensure Tier 3 (Normalization/Parsing) is completed before Tier 4 (Content Inspection/WAF). Always verify WAF effectiveness with reproduction scripts that simulate unparsed vs. parsed bodies.
