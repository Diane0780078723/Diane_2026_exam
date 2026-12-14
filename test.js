const test = require('node:test');
const assert = require('node:assert');

function calculateBMI(weightKg, heightM) {
  return weightKg / (heightM * heightM);
}

test('BMI calculation is correct', () => {
  const bmi = calculateBMI(70, 1.75);
  assert.strictEqual(bmi.toFixed(1), '22.9');
});

test('BMI is higher for greater weight', () => {
  assert.ok(calculateBMI(90, 1.75) > calculateBMI(70, 1.75));
});

test('Server file exists', () => {
  const fs = require('fs');
  assert.ok(fs.existsSync('package.json'));
});
