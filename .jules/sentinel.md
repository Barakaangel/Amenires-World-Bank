# Sentinel Security Journal

## 2025-02-17 - Insecure Pseudo-Random Number Generation (Math.random) in Core Security Utilities
**Vulnerability:** The use of `Math.random()` in core security functions, specifically `generateSecurePassword` (and similarly for temporary password generation or security code routines), leads to cryptographically insecure, predictable output.
**Learning:** `Math.random()` is not cryptographically secure and relies on a predictable seed state. In password generators, this drastically reduces the search space for an attacker and renders password strength validation ineffective against brute-force attacks if the seed state can be estimated.
**Prevention:** For any security-sensitive operations (password generation, OTPs, token creation, etc.), always utilize a cryptographically secure pseudo-random number generator (CSPRNG) such as Node.js's built-in `crypto.randomInt` or `crypto.randomBytes`. Shuffling operations should also use unbiased, secure algorithms like Durstenfeld/Fisher-Yates with CSPRNG indexes.
