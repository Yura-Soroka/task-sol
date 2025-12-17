function getTriangleValue(a, b, c) {
  if (a + b <= c || a + c <= b || b + c <= a || typeof(a) !== "number" || typeof(b)  !== "number" || typeof(c)  !== "number") {
    return -1
  }

  const p = (a + b + c) / 2
  
  return Math.sqrt(p * (p - a) * (p - b) * (p - c))
  
}

console.log (getTriangleValue())