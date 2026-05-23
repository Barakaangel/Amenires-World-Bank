## 2026-05-22 - [Secure Randomness and Unbiased Shuffling]
**Vulnerability:** Use of `Math.random()` for password generation and biased shuffling using `.sort(() => Math.random() - 0.5)`.
**Learning:** `Math.random()` is a PRNG that is not cryptographically secure, making generated secrets predictable. Shuffling by sorting with a random comparator does not produce a uniform distribution, further reducing the entropy of generated passwords.
**Prevention:** Always use `crypto.randomInt` for security-sensitive random values and implement the Fisher-Yates algorithm for unbiased shuffling.
