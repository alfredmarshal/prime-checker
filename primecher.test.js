import { test } from "node:test";
import assert from "node:assert/strict";
import { isPrime, primesInRange, nextPrime } from "./primeChecker.js";

test("isPrime", () => {
  for (const n of [2, 3, 5, 97, 7919]) assert.equal(isPrime(n), true);
  for (const n of [-7, 0, 1, 4, 25, 49, 7917]) assert.equal(isPrime(n), false);
});

test("rejects invalid input", () => {
  for (const bad of [2.5, "7", NaN, Infinity, null]) {
    assert.throws(() => isPrime(bad), TypeError);
  }
});

test("primesInRange and nextPrime", () => {
  assert.deepEqual(primesInRange(10, 30), [11, 13, 17, 19, 23, 29]);
  assert.deepEqual(primesInRange(30, 10), []);
  assert.equal(nextPrime(13), 17);
  assert.equal(nextPrime(-10), 2);
});
