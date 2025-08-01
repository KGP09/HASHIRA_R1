const BigInt = global.BigInt || require("big-integer"); // Node 10+ has native BigInt

/**
 * Convert encoded string in a base to a BigInt decimal value
 * Supports bases 2 to 36 (for letters)
 */
function decodeValue(valueStr, base) {
  // Using BigInt for arbitrary large number support
  base = parseInt(base);

  // For bases > 10, characters can be digits + letters
  // JavaScript's BigInt parseInt does not support base > 36, so we handle manually:

  let digits = "0123456789abcdefghijklmnopqrstuvwxyz";
  valueStr = valueStr.toLowerCase();

  let result = BigInt(0);
  let b = BigInt(base);

  for (let char of valueStr) {
    let digit = digits.indexOf(char);
    if (digit === -1 || digit >= base) {
      throw new Error(`Invalid digit '${char}' for base ${base}`);
    }
    result = result * b + BigInt(digit);
  }
  return result;
}

/**  
 * Lagrange interpolation at x=0 (to find secret C)
 * points: array of {x: Number, y: BigInt}
 */
function lagrangeInterpolationAtZero(points) {
  let secret = 0; // use Number for interpolation

  const len = points.length;

  for (let i = 0; i < len; i++) {
    const xi = Number(points[i].x);
    const yi = Number(points[i].y); // convert BigInt to Number

    let li = 1;

    for (let j = 0; j < len; j++) {
      if (i === j) continue;

      const xj = Number(points[j].x);
      li *= (0 - xj) / (xi - xj);
    }

    secret += yi * li;
  }

  return secret;
}

/**
 * Modular Inverse using Extended Euclidean Algorithm
 * Here, since we don't have a modulus, we'll treat the calculation with rational arithmetic
 * So implement rational inverse as division.
 *
 * For Shamir in field, mod prime is needed, but problem doesn't mention prime modulus.
 * So we do floating point for demo purposes.
 *
 * Note: Since y is BigInt, this may cause issues if rational numbers are needed.
 * For simplicity, we convert to Number here.
 */
function modInverse(num) {
  // Here "modInverse" in normal Shamir is mod inverse mod prime.
  // Since no prime modulus given, this is just division.
  // So modInverse(a) = 1/a

  // For BigInt, convert to Number (possible loss)
  // In production, rational number libraries are used.
  return 1 / Number(num);
}

module.exports = { decodeValue, lagrangeInterpolationAtZero };
