## 2026-07-06 - WAF Bypass via Middleware Ordering
**Vulnerability:** The Web Application Firewall (WAF) was positioned before the body-parsing middleware (`express.json()`). As a result, `req.body` was undefined during WAF inspection, allowing malicious JSON payloads to bypass all regex-based checks.
**Learning:** Middleware that inspects request content (WAF, sanitizers, validators) is dependent on the state of the request object. If they run before the body is parsed, they are effectively blind to the payload.
**Prevention:** Implement a "Tiered Defense" middleware ordering: Tier 1: Connection/IP checks -> Tier 2: Normalization/Parsing -> Tier 3: Content Inspection/WAF -> Tier 4: Business Logic.
