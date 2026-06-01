# 🛡️ Sentinel Security Journal

## 2026-05-22 - WAF Bypass via Middleware Ordering
**Vulnerability:** The Web Application Firewall (WAF) middleware was executed before the body-parsing middleware (`express.json()`).
**Learning:** Middleware execution order is critical. When a middleware depends on `req.body` being populated, it must be placed after the appropriate body parser.
**Prevention:** Always place security inspection middleware that analyzes request payloads after the payload has been parsed into a usable format.

---
