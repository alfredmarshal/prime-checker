/**
 * Prime number utilities (ES module).
 */

function assertSafeInteger(n, name = "n") {
  if (!Number.isSafeInteger(n)) {
    throw new TypeError(`${name} must be a safe integer, received: ${String(n)}`);
  }
}

/** Returns true if n is prime. Uses 6k ± 1 trial division, O(√n). */
export function isPrime(n) {
  assertSafeInteger(n);
  if (n < 2) return false;
  if (n < 4) return true; // 2 and 3
  if (n % 2 === 0 || n % 3 === 0) return false;

  for (let i = 5; i * i <= n; i += 6) {
    if (n % i === 0 || n % (i + 2) === 0) return false;
  }
  return true;
}

/** Returns all primes from start to end (inclusive). */
export function primesInRange(start, end) {
  assertSafeInteger(start, "start");
  assertSafeInteger(end, "end");

  const primes = [];
  for (let n = Math.max(start, 2); n <= end; n++) {
    if (isPrime(n)) primes.push(n);
  }
  return primes;
}

/** Returns the smallest prime greater than n. */
export function nextPrime(n) {
  assertSafeInteger(n);
  let candidate = Math.max(n + 1, 2);
  while (!isPrime(candidate)) candidate++;
  return candidate;
}
