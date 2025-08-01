const fs = require("fs");
const { decodeValue, lagrangeInterpolationAtZero } = require("./utils");

function main() {
  const data = fs.readFileSync("./input.json", "utf-8");
  const input = JSON.parse(data);

  const n = input.keys.n;
  const k = input.keys.k;

  let points = [];

  for (let i = 0; i < n; i++) {
    const key = (i + 1).toString();
    if (!input[key]) continue;

    const x = parseInt(key);
    const base = input[key].base;
    const value = input[key].value;

    // Decode y
    const y = decodeValue(value, base);

    points.push({ x, y });
  }

  // Use only first k points (minimum required to reconstruct)
  const pointsToUse = points.slice(0, k);

  // Find secret C by Lagrange Interpolation at x=0
  const secret = lagrangeInterpolationAtZero(pointsToUse);

  console.log("Recovered secret (C):", secret.toString());
}

main();
