## 2026-07-11 - [WAF Bypass via Middleware Ordering]
**Vulnerability:** The Web Application Firewall (WAF) was positioned before body-parsing middleware (`express.json()`), causing it to inspect an undefined `req.body` for JSON requests.
**Learning:** Security middleware that inspects request content (WAF, Sanitizers) must be placed AFTER body parsers in the middleware stack to ensure they have access to the data they are intended to protect.
**Prevention:** Always verify that `express.json()` and `express.urlencoded()` precede any content-inspection middleware in the Express `app.use()` chain.
