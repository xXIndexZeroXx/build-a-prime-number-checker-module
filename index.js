// returns true when n is prime, false otherwise.
function isPrime(n) {
  if (!Number.isInteger(n) || n < 2) {
    return false;
  }
  if (n < 4) {
    return true;
  }
  if (n % 2 === 0) {
    return false;
  }
  for (let divisor = 3; divisor * divisor <= n; divisor += 2) {
    if (n % divisor === 0) {
      return false;
    }
  }
  return true;
}

module.exports = { isPrime };
