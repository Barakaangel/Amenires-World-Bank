## 2026-06-28 - [Insecure Secret Fallbacks]
**Vulnerability:** Use of hardcoded default strings as fallbacks for JWT secrets when environment variables are missing.
**Learning:** Hardcoded fallbacks ('amenires-jwt-secret-key', 'amenires-secret-key-2024') create a predictable attack vector in production environments where configuration might be incomplete. If an attacker knows the default secret, they can forge valid JWTs and bypass authentication.
**Prevention:** Always enforce mandatory environment configuration for sensitive keys. Fail the application start or throw a fatal error if required security secrets are missing, rather than falling back to an insecure default.
