# Sentinel Security Journal

## 2026-06-27 - [WAF Bypass via Middleware Ordering & Stack Optimization]
**Vulnerability:** The Web Application Firewall (`wafMiddleware`) was positioned before the body-parsing middleware (`express.json()`). This caused the WAF to receive an `undefined` request body, effectively bypassing all regex-based security checks for JSON payloads.
**Learning:** In Express.js, security middleware that inspects `req.body` must be ordered *after* body-parsing middleware to be effective. However, body parsing is a resource-intensive operation. A "perfect" security stack should execute "cheap" checks (IP filtering, global rate limiting, request size limits) *before* body parsing to mitigate DoS risks, while ensuring that "expensive" content-based checks (WAF, sanitization, validation) occur *after* the body is parsed.
**Prevention:** Follow a tiered middleware ordering:
1. **Tier 1 (Cheap/Early):** Security Headers, IP Filtering, Global Rate Limiting, Request Size Limits.
2. **Tier 2 (Parsing):** Body Parsers (`express.json`, `express.urlencoded`).
3. **Tier 3 (Expensive/Content-based):** WAF, Specific/Sensitive Rate Limiters, Data Sanitizers (`mongoSanitize`, `xss`, `hpp`).
4. **Tier 4 (Application):** Routes and business logic.
