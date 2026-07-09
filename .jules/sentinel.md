## 2026-07-06 - [WAF Bypass via Middleware Ordering]
**Vulnerability:** WAF previously failed to block malicious payloads when ordered before body-parsing, but succeeds when ordered correctly.
**Learning:** If wafMiddleware runs before the body-parser, req.body is undefined, causing regex checks to be skipped for JSON payloads.
**Prevention:** Always position body parsers (json, urlencoded) before content-inspection middleware (WAF, sanitizers).

## 2026-07-09 - [Middleware Blind Spot: WAF Bypass via Ordering]
**Vulnerability:** Web Application Firewall (WAF) was blind to JSON payloads because it was positioned before the body-parser middleware.
**Learning:** Middleware in Express executes sequentially. If content-inspection middleware (like a WAF) runs before the request body is parsed (express.json()), it will see an undefined req.body, effectively skipping inspection for all JSON-based attacks.
**Prevention:** Always ensure body-parsing middleware precedes content-inspection and sanitization middleware. Adopt a tiered middleware model where connection-level checks come first, followed by parsing, then deep content inspection.

## 2026-07-09 - [Hardcoded Cryptographic Fallbacks]
**Vulnerability:** Several server entry points and controllers used hardcoded fallback strings for JWT_SECRET if the environment variable was missing.
**Learning:** Fallback secrets are often known or easily guessed, making the application vulnerable to token forgery if misconfigured. Security-critical secrets must never have defaults in the codebase.
**Prevention:** Implement mandatory environment checks at startup. Fail fast and loud (or exit in production) if critical secrets are missing or set to insecure known values.
