## 2025-05-15 - Insecure RNG in Security Utilities
**Vulnerability:** Use of `Math.random()` for sensitive generation including passwords and OTPs. `Math.random()` is a PRNG and is predictable if the seed is known or through state reconstruction.
**Learning:** Security-sensitive utilities like password generators and OTP handlers were using standard library PRNGs instead of cryptographically secure alternatives (CSPRNG), making them vulnerable to prediction attacks. Additionally, array shuffling using `.sort(() => Math.random() - 0.5)` is both insecure and biased.
**Prevention:** Always use `crypto.randomInt` or `crypto.randomBytes` for any security-sensitive random value. For shuffling, implement a Fisher-Yates shuffle using a CSPRNG.
