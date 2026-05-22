## 2026-05-22 - [Secure Randomness Refactoring]
**Vulnerability:** Use of `Math.random()` for security-sensitive logic, including password generation (shuffling and character selection) and SMS OTP generation.
**Learning:** `Math.random()` in Node.js is not cryptographically secure. While convenient, it can lead to predictable patterns that attackers might exploit to guess passwords or OTPs. Shuffling with `.sort(() => Math.random() - 0.5)` is also biased and insecure.
**Prevention:** Always use the Node.js `crypto` module for security-related random values. Use `crypto.randomInt` for integers and Fisher-Yates shuffle with `crypto.randomInt` for shuffling arrays securely.
