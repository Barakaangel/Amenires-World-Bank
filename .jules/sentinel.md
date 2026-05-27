# 🛡️ Sentinel Security Journal - Amenires World Bank

## 2024-05-20 - [Secure Randomness Hardening]
**Vulnerability:** Use of `Math.random()` for security-sensitive operations including password generation and OTP (One-Time Password) generation.
**Learning:** The system relied on `Math.random()`, which is a PRNG (Pseudo-Random Number Generator) that is not cryptographically secure. This could allow an attacker to predict generated passwords or OTPs if they can observe enough previous values. Furthermore, the shuffling logic in `generateSecurePassword` used a weak `sort(() => Math.random() - 0.5)` pattern which is known to be biased.
**Prevention:** Always use the Node.js `crypto` module (specifically `crypto.randomInt`, `crypto.randomBytes`, or `crypto.randomFillSync`) for any security-sensitive randomness. Implement the Fisher-Yates shuffle algorithm for unbiased and secure shuffling of strings or arrays.

## 2024-05-20 - [Registry Version Alignment]
**Vulnerability:** Build/Dependency failure due to unavailable versions in the public registry.
**Learning:** Several packages in `package.json` requested versions that did not exist in the public npm registry (e.g., `fingerprint-generator^2.2.1` vs available `2.1.82`). This prevents deterministic builds and can lead to environment inconsistency.
**Prevention:** Verify package versions against the registry before committing `package.json` changes. Use `pnpm view <package> versions` to check available versions.

## 2024-05-20 - [Binary Dependency Mocking in Tests]
**Vulnerability:** Test suite failure due to missing binary bindings (`argon2.node`).
**Learning:** In certain CI/sandbox environments, binary dependencies like `argon2` or `bcrypt` may not have the required native bindings compiled. This causes standard test runners like `jest` to fail even if the logic being tested is unrelated.
**Prevention:** For standalone security verification, use a `Module.prototype.require` hook to mock missing or broken binary dependencies, allowing core logic (like secure random generation) to be verified without requiring a full native environment.
