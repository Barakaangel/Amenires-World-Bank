## 2026-07-06 - [WAF Bypass via Middleware Ordering]
**Vulnerability:** WAF previously failed to block malicious payloads when ordered before body-parsing, but succeeds when ordered correctly.
**Learning:** If wafMiddleware runs before the body-parser, req.body is undefined, causing regex checks to be skipped for JSON payloads.
**Prevention:** Always position body parsers (json, urlencoded) before content-inspection middleware (WAF, sanitizers).

## 2026-07-09 - [Hardcoded Cryptographic Fallbacks]
**Vulnerability:** Several server entry points and controllers used hardcoded fallback strings for JWT_SECRET if the environment variable was missing.
**Learning:** Fallback secrets are often known or easily guessed, making the application vulnerable to token forgery if misconfigured. Security-critical secrets must never have defaults in the codebase.
**Prevention:** Implement mandatory environment checks at startup. Fail fast and loud (or exit in production) if critical secrets are missing or set to insecure known values.

## 2026-07-09 - [Authorization without Rate Limiting]
**Vulnerability:** Authorized route handlers in pro-server.js and server-full.js were not rate-limited, exposing them to brute-force or DoS attacks.
**Learning:** CodeQL identifies routes performing authorization without corresponding rate limiting as high-severity vulnerabilities. Standard middleware like express-rate-limit should be used.
**Prevention:** Ensure all authorized endpoints, especially those involved in sensitive operations or using jwt.verify, are protected by rate limiting.
