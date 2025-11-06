function sum(a, b) {
  return a + b;
}

function greet(name) {
  return `Hello, ${name}!`;
}

module.exports = { sum, greet };

if (require.main === module) {
  console.log("Sample Node.js app running for Lab 3 CI/CD.");
  console.log(greet("University of Suffolk DevOps Student"));
}
