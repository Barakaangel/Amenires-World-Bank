## 2026-07-19 - WAF Bypass via Middleware Misordering
**Vulnerability:** Web Application Firewall (WAF) regex inspection was completely bypassed for JSON/urlencoded POST, PUT, and PATCH bodies. Because `wafMiddleware` was configured before body-parsing middlewares (`express.json()` and `express.urlencoded()`), `req.body` was `undefined` during WAF inspection, causing `JSON.stringify(req.body)` to result in the string `"undefined"` or empty object structures, which easily skipped detection.
**Learning:** Express.js executes middlewares sequentially in the order they are registered. If security middlewares rely on parsed fields like `req.body` to scan for SQL Injection, Cross-Site Scripting (XSS), or Command Injection, they must be registered strictly *after* body parsers. Otherwise, security checks are performed on unparsed/empty inputs and bypassed silently.
**Prevention:** Always structure the middleware stack in explicit defense-in-depth tiers:
1. Tier 1: Connection & request limits (IP filtering, rate-limiting, security headers, raw content size checking).
2. Tier 2: Body parsing (decoding raw payloads into JSON/urlencoded objects).
3. Tier 3: WAF inspection & sanitization (checking input parameters, query strings, and parsed request bodies).
4. Tier 4: Route handling and application logic.
