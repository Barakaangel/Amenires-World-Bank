# Sentinel Security Journal - Amenires World Bank

This journal records critical security learnings for the Amenires World Bank repository.

## 2026-03-30 - [WAF Bypass via Middleware Ordering]
**Vulnerability:** WAF inspection of request JSON/urlencoded bodies is bypassed because the WAF middleware runs prior to body-parsing tiers, resulting in `req.body` being `undefined` and yielding a stringified `'undefined'` payload.
**Learning:** In Express application structures, ordering of middleware defines the execution hierarchy. When WAF rules inspect properties of the request object like `req.body` before `express.json()` or `express.urlencoded()` parser middleware executes, the payload evaluates to `undefined`, which standard regex tests (e.g. for SQL injection, XSS) fail to matches.
**Prevention:** Always structure Express middleware pipelines with explicit tiered defense architecture. Define request formatting and parsing middlewares (CORS, body parsers) prior to WAF and payload sanitization middlewares to guarantee deep request body inspection.
