## 2026-07-02 - WAF Bypass via Middleware Ordering
**Vulnerability:** The Web Application Firewall (WAF) was positioned before the body-parsing middleware in `server.js`. This caused `req.body` to be undefined when the WAF executed, allowing malicious JSON payloads to bypass regex security checks.
**Learning:** `JSON.stringify(undefined)` returns the string "undefined", which rarely matches malicious patterns (SQLi, XSS). Security middlewares that inspect the request body must always be ordered after the corresponding body-parsers.
**Prevention:** Implement a 'Tiered Middleware' approach:
1. Cheap/Infrastructure checks (IP Filter, Global Rate Limit, Request Size Limit)
2. Body Parsing (express.json, express.urlencoded)
3. Content Security (WAF, Sanitization, Data Validation)
4. Specific/Expensive checks (Auth Rate Limiting, Slow Down)
