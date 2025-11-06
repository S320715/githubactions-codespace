const { sum, greet } = require('../src/app');

test('adds 2 + 3 to equal 5', () => {
  expect(sum(2, 3)).toBe(5);
});

test('greet function returns correct string', () => {
  expect(greet('Ashurani')).toBe('Hello, Ashurani!');
});
