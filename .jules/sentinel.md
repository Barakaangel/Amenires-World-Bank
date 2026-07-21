## 2024-07-21 - [CSPRNG Password Generation Hardening]
**Vulnerability:** Weak, predictable pseudo-random number generation via `Math.random()` used in generating passwords (`generateSecurePassword`).
**Learning:** Functions that rely on `Math.random()` are highly predictable and susceptible to seed prediction attacks, making automatically generated passwords weak. Shuffling arrays using basic sorting with `Math.random() - 0.5` is biased and insecure.
**Prevention:** Always generate cryptographically secure random integers or bytes using Node.js's built-in `crypto` module, specifically `crypto.randomInt` for character extraction and array shuffling (using the Fisher-Yates algorithm).
