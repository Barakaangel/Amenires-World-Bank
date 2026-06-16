## 2026-06-15 - WAF Bypass via Middleware Ordering
**Vulnerability:** The Web Application Firewall (WAF) was positioned before the body-parsing middleware (`express.json()`) in the Express middleware stack. This meant that `req.body` was `undefined` when the WAF executed, allowing malicious JSON payloads to bypass all regex-based security checks.

**Learning:** In Express.js, any security middleware that needs to inspect the request body (like a WAF or data sanitization tools) must be placed AFTER the body-parsing middleware. If placed before, it remains "blind" to the payload.

**Prevention:** Always ensure `express.json()` and `express.urlencoded()` are executed before WAF and sanitization middleware. The recommended order is:
1. Security Headers (Helmet)
2. DoS Protection (IP Filter, Rate Limiting)
3. CORS
4. Body Parsers
5. Data Sanitization (Mongo Sanitize, XSS Clean)
6. WAF
7. Routes
